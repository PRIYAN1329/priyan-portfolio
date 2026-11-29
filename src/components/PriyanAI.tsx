import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Bot,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { MarkdownMessage } from './ai/MarkdownMessage';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const WELCOME_MESSAGE =
  "Hi! I'm Priyan AI, your intelligent assistant. I can help you explore Priyan's projects, engineering skills, services, certifications and portfolio, or answer Mechanical Engineering questions based on technical knowledge.";

const SUGGESTED_CATEGORIES = [
  {
    label: 'Portfolio Questions',
    questions: [
      'Tell me about Priyan.',
      'What projects has Priyan completed?',
      'What services does he provide?',
      'Tell me about his achievements.',
      'What certifications has he completed?',
    ],
  },
  {
    label: 'Engineering Questions',
    questions: [
      'Explain the four-bar mechanism.',
      "What is Gruebler's equation?",
      'Explain the difference between accuracy and precision.',
      'Explain the crank and slotted lever quick-return mechanism.',
      'What is a Coordinate Measuring Machine?',
    ],
  },
  {
    label: 'Learning & Sessions',
    questions: [
      'Does Priyan provide online classes?',
      'Help me understand machine mechanisms.',
    ],
  },
] as const;

const MAX_INPUT_CHARS = 2000;
const REQUEST_TIMEOUT_MS = 30000;
const HEALTH_TIMEOUT_MS = 4000;
const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/+$/, '') ?? '';

type ServiceStatus = 'online' | 'connecting' | 'degraded' | 'offline';

const STATUS_META: Record<
  ServiceStatus,
  { label: string; dotClass: string; pillClass: string; title: string }
> = {
  online: {
    label: 'Online',
    dotClass: 'bg-emerald-400',
    pillClass: 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300',
    title: 'Backend and AI configuration ready',
  },
  connecting: {
    label: 'Connecting',
    dotClass: 'bg-amber-400 animate-pulse',
    pillClass: 'bg-white/10 border-white/20 text-gray-300',
    title: 'Checking PRIYAN AI backend connectivity',
  },
  degraded: {
    label: 'Degraded',
    dotClass: 'bg-amber-400',
    pillClass: 'bg-amber-500/15 border-amber-500/35 text-amber-200',
    title: 'Backend is reachable, but the AI provider is temporarily limited or unconfigured',
  },
  offline: {
    label: 'Offline',
    dotClass: 'bg-red-500',
    pillClass: 'bg-red-500/15 border-red-500/35 text-red-300',
    title: 'Cannot reach the PRIYAN AI backend server',
  },
};

interface ApiErrorPayload {
  detail?: unknown;
  error_code?: string;
}

function formatBackendError(
  status: number,
  payload: ApiErrorPayload | null
): { message: string; nextStatus: ServiceStatus } {
  const code = payload?.error_code;
  const rawDetail =
    typeof payload?.detail === 'string' && payload.detail.trim() ? payload.detail.trim() : '';

  // Non-JSON 500/502/504 response from Vite proxy when Uvicorn is unreachable on port 8000
  if (!payload && status >= 500) {
    return {
      message: 'Unable to reach the Priyan AI backend server. Please verify the backend is running.',
      nextStatus: 'offline',
    };
  }

  if (code === 'quota_exceeded' || status === 429) {
    return {
      message:
        rawDetail || 'The AI service has temporarily reached its usage limit. Please try again later.',
      nextStatus: 'degraded',
    };
  }
  if (
    code === 'auth_error' ||
    code === 'missing_api_key' ||
    code === 'unsupported_model' ||
    status === 401 ||
    status === 403
  ) {
    return {
      message: 'The AI service configuration is currently unavailable.',
      nextStatus: 'degraded',
    };
  }
  if (code === 'timeout' || status === 504) {
    return {
      message: 'The AI response took too long. Please try again.',
      nextStatus: 'degraded',
    };
  }
  if (code === 'network_error') {
    return {
      message: 'Unable to connect to the AI service. Please try again.',
      nextStatus: 'degraded',
    };
  }
  if (code === 'service_unavailable' || status === 503) {
    return {
      message: rawDetail || 'The AI service is temporarily unavailable.',
      nextStatus: 'degraded',
    };
  }
  if (code === 'invalid_request' || status === 400 || status === 422) {
    return {
      message: rawDetail || 'Please check your message and try again.',
      nextStatus: 'online',
    };
  }
  return {
    message: rawDetail || 'The AI service is temporarily unavailable.',
    nextStatus: 'degraded',
  };
}

export const PriyanAI: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [serviceStatus, setServiceStatus] = useState<ServiceStatus>('connecting');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const inFlightRef = useRef(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const isNearBottomRef = useRef(true);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const verifyBackendHealth = async () => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), HEALTH_TIMEOUT_MS);
    setServiceStatus((prev) => (prev === 'online' ? prev : 'connecting'));

    try {
      const res = await fetch(`${API_BASE}/api/health`, {
        method: 'GET',
        signal: controller.signal,
      });
      const data = (await res.json().catch(() => null)) as
        | { status?: string; api_key_configured?: boolean }
        | null;

      if (!res.ok || !data || typeof data.status !== 'string') {
        setServiceStatus('offline');
        return;
      }
      setServiceStatus(data.api_key_configured ? 'online' : 'degraded');
    } catch {
      setServiceStatus('offline');
    } finally {
      window.clearTimeout(timer);
    }
  };

  // Lightweight zero-token backend health probe on initial load & when chat opens
  useEffect(() => {
    void verifyBackendHealth();
  }, []);

  useEffect(() => {
    if (isOpen) {
      void verifyBackendHealth();
    }
  }, [isOpen]);

  const handleScrollArea = () => {
    const el = scrollAreaRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    isNearBottomRef.current = distanceFromBottom < 80;
  };

  // Scroll only the internal conversation container to bottom without moving the outer page
  useEffect(() => {
    if (!isOpen) return;
    const el = scrollAreaRef.current;
    if (!el || !isNearBottomRef.current) return;
    const raf = window.requestAnimationFrame(() => {
      el.scrollTop = el.scrollHeight;
    });
    return () => window.cancelAnimationFrame(raf);
  }, [isOpen, messages, isLoading, errorMessage]);

  // Auto-grow textarea height smoothly up to max-h-24 while keeping input area compact
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = `${Math.min(ta.scrollHeight, 96)}px`;
  }, [inputValue, isOpen]);

  // Escape closes the chat window when open
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  // Focus text area cleanly upon opening
  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      textareaRef.current?.focus({ preventScroll: true });
    }, 180);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  const sendMessage = async (rawText: string, options?: { isRetry?: boolean }) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading || inFlightRef.current) return;

    if (trimmed.length > MAX_INPUT_CHARS) {
      setErrorMessage(`Please shorten your message to under ${MAX_INPUT_CHARS} characters.`);
      return;
    }

    const isRetry = Boolean(options?.isRetry);
    const historySource = isRetry ? messages.slice(0, -1) : messages;
    const historyForRequest = historySource.slice(-12).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    if (!isRetry) {
      const userMsg: ChatMessage = {
        id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        role: 'user',
        content: trimmed,
      };
      setMessages((prev) => [...prev, userMsg]);
      setInputValue('');
    }

    isNearBottomRef.current = true;
    inFlightRef.current = true;
    setErrorMessage(null);
    setLastFailedPrompt(null);
    setIsLoading(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: trimmed,
          conversation: historyForRequest,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { response?: string; detail?: unknown; error_code?: string }
        | null;

      if (!response.ok) {
        const mapped = formatBackendError(response.status, data);
        setServiceStatus(mapped.nextStatus);
        throw new Error(mapped.message);
      }

      if (!data?.response || typeof data.response !== 'string') {
        setServiceStatus('degraded');
        throw new Error('The AI service returned an unexpected response.');
      }

      setServiceStatus('online');
      const aiMsg: ChatMessage = {
        id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        role: 'assistant',
        content: data.response,
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setLastFailedPrompt(trimmed);
      let friendly = 'The AI service is temporarily unavailable.';
      if (err instanceof DOMException && err.name === 'AbortError') {
        setServiceStatus('degraded');
        friendly = 'The AI response took too long. Please try again.';
      } else if (err instanceof TypeError) {
        setServiceStatus('offline');
        friendly = 'Unable to reach the Priyan AI backend server. Please verify the backend is running.';
      } else if (err instanceof Error && err.message.trim()) {
        friendly = err.message;
      }
      setErrorMessage(friendly);
    } finally {
      window.clearTimeout(timeoutId);
      inFlightRef.current = false;
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void sendMessage(inputValue);
  };

  const handleTextareaKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(inputValue);
    }
  };

  const handleReset = () => {
    if (isLoading || inFlightRef.current) return;
    setMessages([]);
    setErrorMessage(null);
    setLastFailedPrompt(null);
    setInputValue('');
    textareaRef.current?.focus({ preventScroll: true });
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <>
      {/* Floating Launcher Button (bottom-right, fixed, subtle glow & tooltip) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            key="priyan-ai-launcher"
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[95] group"
          >
            {/* Desktop hover tooltip */}
            <span
              aria-hidden="true"
              className="pointer-events-none hidden sm:inline-flex items-center gap-1.5 absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-red-500/35 bg-[#09090d]/95 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-gray-100 shadow-lg opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 backdrop-blur-md"
            >
              <Sparkles className="w-3 h-3 text-red-400" />
              Ask Priyan AI
            </span>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open Priyan AI Engineering & Portfolio Assistant"
              title="Ask Priyan AI"
              className="relative flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-red-500/55 bg-[#0b0b10]/95 text-white shadow-[0_8px_30px_rgba(0,0,0,0.75),0_0_24px_rgba(220,38,38,0.38)] backdrop-blur-xl hover:border-red-400 hover:bg-red-950/80 hover:scale-105 hover:shadow-[0_10px_34px_rgba(0,0,0,0.85),0_0_32px_rgba(239,68,68,0.55)] transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
            >
              <Bot className="w-6 h-6 text-red-400 group-hover:text-white transition-colors" />
              <span
                aria-hidden="true"
                className={`absolute top-1 right-1 h-2.5 w-2.5 rounded-full ring-2 ring-[#0b0b10] ${STATUS_META[serviceStatus].dotClass}`}
              />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Responsive Floating Chat Window (outer wrapper handles fixed viewport bounds cleanly without .glass position conflict) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="priyan-ai-window"
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="false"
            aria-label="PRIYAN AI Chat Assistant"
            className="fixed inset-2 sm:inset-auto sm:bottom-5 sm:right-5 md:bottom-6 md:right-6 z-[110] w-auto sm:w-[min(410px,calc(100vw-32px))] md:w-[min(440px,calc(100vw-40px))] h-[calc(100dvh-16px)] sm:h-[min(650px,calc(100dvh-112px))] md:h-[min(670px,calc(100dvh-116px))] flex flex-col"
          >
            <section className="glass glass-strong relative flex flex-col w-full h-full min-h-0 overflow-hidden rounded-3xl border border-red-500/35 shadow-[0_24px_80px_rgba(0,0,0,0.92),0_0_50px_rgba(220,38,38,0.2)]">
              {/* Subtle crimson top accent line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/75 to-transparent"
              />

              {/* 1. Fixed Header */}
              <header className="shrink-0 flex items-center justify-between gap-2.5 px-4 py-3 sm:px-5 sm:py-3.5 border-b border-white/[0.08] bg-black/60">
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                  <div className="relative flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-2xl border border-red-500/40 bg-red-600/15 text-red-400 shadow-[0_0_18px_rgba(220,38,38,0.25)]">
                    <Bot className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-black ${STATUS_META[serviceStatus].dotClass}`}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 min-w-0">
                      <h2 className="text-sm sm:text-base font-bold uppercase tracking-[0.12em] text-white truncate">
                        PRIYAN AI
                      </h2>
                      <span
                        title={STATUS_META[serviceStatus].title}
                        className={`shrink-0 inline-flex items-center rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${STATUS_META[serviceStatus].pillClass}`}
                      >
                        {STATUS_META[serviceStatus].label}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400 truncate">
                      Engineering &amp; Portfolio Assistant
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {messages.length > 0 && (
                    <button
                      type="button"
                      onClick={handleReset}
                      disabled={isLoading}
                      aria-label="Reset conversation"
                      title="Reset conversation"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-gray-400 hover:text-white hover:border-red-500/45 transition-all cursor-pointer disabled:opacity-40"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close Priyan AI"
                    title="Close"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-gray-300 hover:text-white hover:border-red-500/55 hover:bg-red-600/20 transition-all cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </header>

              {/* 2. Independent Scrollable Conversation & Suggestions Area */}
              <div
                ref={scrollAreaRef}
                onScroll={handleScrollArea}
                tabIndex={0}
                aria-label="Conversation messages"
                className="achievement-modal-scroll flex-1 min-h-0 overflow-y-auto overflow-x-hidden overscroll-contain px-3.5 py-3.5 sm:px-4 sm:py-4 space-y-3 focus:outline-none"
              >
                {/* Welcome Message */}
                <div className="glass-panel-card rounded-2xl rounded-tl-md border border-white/[0.08] p-3 sm:p-3.5 max-w-full">
                  <MarkdownMessage content={WELCOME_MESSAGE} />
                </div>

                {/* Compact Categorized Suggested Questions (shown before chat begins) */}
                {messages.length === 0 && (
                  <div className="space-y-2.5 pt-0.5">
                    {SUGGESTED_CATEGORIES.map((group) => (
                      <div
                        key={group.label}
                        className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-2.5 space-y-1.5"
                      >
                        <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-red-400">
                          {group.label}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {group.questions.map((question) => (
                            <button
                              key={question}
                              type="button"
                              onClick={() => void sendMessage(question)}
                              className="text-left max-w-full [overflow-wrap:anywhere] rounded-lg border border-white/10 bg-white/[0.04] hover:bg-red-600/15 hover:border-red-500/45 px-2.5 py-1 text-[11px] leading-snug text-gray-200 hover:text-white transition-all cursor-pointer"
                            >
                              {question}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Message History */}
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18 }}
                    className={`flex max-w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.role === 'user' ? (
                      <div className="max-w-[85%] rounded-2xl rounded-br-md border border-red-500/40 bg-gradient-to-br from-red-600/35 to-red-950/55 px-3.5 py-2.5 text-xs sm:text-sm text-white leading-relaxed whitespace-pre-wrap break-words [overflow-wrap:anywhere]">
                        {msg.content}
                      </div>
                    ) : (
                      <div className="max-w-[92%] glass-panel-card rounded-2xl rounded-tl-md border border-white/[0.09] px-3.5 py-2.5 overflow-hidden">
                        <MarkdownMessage content={msg.content} />
                      </div>
                    )}
                  </motion.div>
                ))}

                {/* Typing / Loading Indicator */}
                {isLoading && (
                  <div className="flex justify-start" aria-live="polite" aria-label="Priyan AI is thinking">
                    <div className="glass-panel-card inline-flex items-center gap-2.5 rounded-2xl rounded-tl-md border border-red-500/25 px-3.5 py-2.5">
                      <span className="inline-flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-bounce [animation-delay:-0.24s]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-red-400 animate-bounce [animation-delay:-0.12s]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-red-300 animate-bounce" />
                      </span>
                      <span className="text-[11px] text-gray-400">Priyan AI is thinking...</span>
                    </div>
                  </div>
                )}

                {/* Friendly Error Alert */}
                {errorMessage && (
                  <div
                    role="alert"
                    className="flex items-start justify-between gap-2.5 rounded-2xl border border-red-500/40 bg-red-950/35 px-3.5 py-2.5 text-xs text-red-100 leading-relaxed break-words [overflow-wrap:anywhere]"
                  >
                    <div className="flex items-start gap-2 min-w-0">
                      <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span className="min-w-0">{errorMessage}</span>
                    </div>
                    {lastFailedPrompt && (
                      <button
                        type="button"
                        onClick={() => void sendMessage(lastFailedPrompt, { isRetry: true })}
                        disabled={isLoading}
                        className="shrink-0 rounded-lg border border-red-400/40 bg-red-600/20 hover:bg-red-600/35 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-red-100 transition-colors cursor-pointer disabled:opacity-40"
                      >
                        Retry
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* 3. Fixed Bottom Input Area */}
              <form
                onSubmit={handleSubmit}
                className="shrink-0 p-3 sm:px-4 sm:py-3 border-t border-white/[0.08] bg-black/70"
              >
                <div className="flex items-end gap-2">
                  <textarea
                    ref={textareaRef}
                    rows={1}
                    maxLength={MAX_INPUT_CHARS}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleTextareaKeyDown}
                    placeholder="Ask about Priyan or Mechanical Engineering..."
                    aria-label="Message Priyan AI"
                    className="glass-input flex-1 min-w-0 max-h-24 min-h-[42px] resize-none overflow-y-auto rounded-2xl border border-white/15 px-3.5 py-2.5 text-xs sm:text-sm text-gray-100 placeholder:text-gray-500 focus:outline-none transition-all [overflow-wrap:anywhere]"
                  />

                  <button
                    type="submit"
                    disabled={!inputValue.trim() || isLoading}
                    aria-label="Send message"
                    title="Send message"
                    className="glass-red flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-2xl text-white transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
                <p className="mt-1.5 px-1 text-[10px] text-gray-500 flex items-center justify-between gap-2">
                  <span className="truncate">Enter to send · Shift+Enter for new line</span>
                  <span className="shrink-0 tabular-nums">
                    {inputValue.length}/{MAX_INPUT_CHARS}
                  </span>
                </p>
              </form>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </>,
    document.body
  );
};
