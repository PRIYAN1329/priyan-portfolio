import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Send,
  X,
} from 'lucide-react';
import {
  BACKGROUND_OPTIONS,
  SESSION_TYPE_OPTIONS,
  SKILL_LEVEL_OPTIONS,
  TOPIC_OPTIONS,
} from '../../data/liveSessionData';
import {
  buildLiveSessionWhatsAppUrl,
  getTodayLocalISO,
  type LiveSessionFormData,
} from '../../utils/whatsappRegistration';

interface LiveSessionRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type FieldKey = keyof LiveSessionFormData;
type FormErrors = Partial<Record<FieldKey, string>>;
type TouchedMap = Partial<Record<FieldKey, boolean>>;

const INITIAL_FORM_DATA: LiveSessionFormData = {
  fullName: '',
  whatsappNumber: '',
  email: '',
  background: '',
  institution: '',
  course: '',
  topic: '',
  skillLevel: '',
  sessionType: '',
  preferredDate: '',
  additionalDetails: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_REGEX = /^[+]?[\d\s().-]{7,24}$/;

function validateField(
  name: FieldKey,
  value: string,
  todayISO: string
): string | undefined {
  const trimmed = value.trim();

  switch (name) {
    case 'fullName':
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Full name must be at least 2 characters.';
      return undefined;

    case 'whatsappNumber': {
      if (!trimmed) return 'Please enter your WhatsApp number.';
      if (!PHONE_ALLOWED_REGEX.test(trimmed)) {
        return 'Enter a valid WhatsApp number (include country code if outside India).';
      }
      const digits = trimmed.replace(/\D/g, '');
      if (digits.length < 7 || digits.length > 15) {
        return 'Phone number must contain between 7 and 15 digits.';
      }
      return undefined;
    }

    case 'email':
      if (!trimmed) return 'Please enter your email address.';
      if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid email address.';
      return undefined;

    case 'background':
      if (!trimmed) return 'Please select your current background.';
      return undefined;

    case 'topic':
      if (!trimmed) return 'Please select what you are interested in learning.';
      return undefined;

    case 'skillLevel':
      if (!trimmed) return 'Please select your current skill level.';
      return undefined;

    case 'sessionType':
      if (!trimmed) return 'Please select the session type.';
      return undefined;

    case 'preferredDate':
      if (trimmed && trimmed < todayISO) {
        return 'Please choose today or a future date as your preference.';
      }
      return undefined;

    default:
      return undefined;
  }
}

function validateForm(data: LiveSessionFormData, todayISO: string): FormErrors {
  const errors: FormErrors = {};
  (Object.keys(data) as FieldKey[]).forEach((key) => {
    const err = validateField(key, data[key], todayISO);
    if (err) errors[key] = err;
  });
  return errors;
}

export const LiveSessionRegistrationModal: React.FC<LiveSessionRegistrationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [formData, setFormData] = useState<LiveSessionFormData>(INITIAL_FORM_DATA);
  const [touched, setTouched] = useState<TouchedMap>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState('');
  const [popupBlocked, setPopupBlocked] = useState(false);

  const todayISO = useMemo(() => getTodayLocalISO(), []);
  const scrollBodyRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  // Body scroll lock with scrollbar compensation
  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyPadding = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.paddingRight = prevBodyPadding;
    };
  }, [isOpen]);

  // Escape key dismissal
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Reset success confirmation back to editable form when reopening (while keeping entered field values)
  useEffect(() => {
    if (!isOpen) return;
    setStep((prev) => (prev === 'success' ? 'form' : prev));
  }, [isOpen]);

  // Focus first field when opening in form view
  useEffect(() => {
    if (!isOpen) return;
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
    if (step === 'form') {
      const timer = window.setTimeout(() => {
        firstInputRef.current?.focus({ preventScroll: true });
      }, 150);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, step]);

  const handleFieldChange = (name: FieldKey, value: string) => {
    const nextData = { ...formData, [name]: value };
    setFormData(nextData);

    if (touched[name] || submitAttempted) {
      const fieldError = validateField(name, value, todayISO);
      setErrors((prev) => {
        const next = { ...prev };
        if (fieldError) next[name] = fieldError;
        else delete next[name];
        return next;
      });
    }
  };

  const handleFieldBlur = (name: FieldKey) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateField(name, formData[name], todayISO);
    setErrors((prev) => {
      const next = { ...prev };
      if (fieldError) next[name] = fieldError;
      else delete next[name];
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitAttempted(true);

    const validationErrors = validateForm(formData, todayISO);
    setErrors(validationErrors);

    const firstInvalidKey = (Object.keys(validationErrors) as FieldKey[])[0];
    if (firstInvalidKey) {
      const el = document.getElementById(`live-session-${firstInvalidKey}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el?.focus({ preventScroll: true });
      return;
    }

    const whatsappUrl = buildLiveSessionWhatsAppUrl(formData);
    setPreparedWhatsAppUrl(whatsappUrl);

    // Trigger WhatsApp directly from user's click/submit event to avoid popup blocking
    const openedWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setPopupBlocked(!openedWindow);
    setStep('success');
  };

  const inputClass = (name: FieldKey) => {
    const hasError = Boolean(errors[name] && (touched[name] || submitAttempted));
    return `w-full px-4 py-3 glass-input rounded-2xl text-sm text-gray-100 placeholder:text-gray-500 focus:outline-none transition-all ${
      hasError
        ? '!border-red-500/80 ring-2 ring-red-500/20'
        : 'border border-white/10'
    }`;
  };

  const labelClass =
    'block text-[11px] font-bold uppercase tracking-[0.16em] text-gray-300 mb-1.5';

  const renderError = (name: FieldKey) => {
    const message = errors[name];
    if (!message || !(touched[name] || submitAttempted)) return null;
    return (
      <p id={`live-session-${name}-error`} role="alert" className="mt-1.5 text-xs text-red-400">
        {message}
      </p>
    );
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="live-session-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="live-session-modal-title"
          className="fixed inset-0 z-[125] flex items-center justify-center p-2.5 sm:p-5 md:p-8 bg-black/85 backdrop-blur-xl"
        >
          <motion.div
            key="live-session-modal-shell"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass glass-strong relative w-full max-w-3xl max-h-[92dvh] sm:max-h-[88dvh] flex flex-col overflow-hidden rounded-3xl border border-red-500/30 shadow-[0_24px_80px_rgba(0,0,0,0.9),0_0_55px_rgba(220,38,38,0.18)]"
          >
            {/* Subtle top red hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/70 to-transparent"
            />

            {/* MODAL HEADER */}
            <header className="shrink-0 flex items-start justify-between gap-4 px-5 py-4 sm:px-7 sm:py-5 border-b border-white/[0.08] bg-black/50">
              <div className="min-w-0 space-y-1">
                <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-[#ff334b]">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.9)]" />
                  ONLINE LEARNING
                </span>
                <h2
                  id="live-session-modal-title"
                  className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white leading-tight"
                >
                  Live Session Registration
                </h2>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-xl">
                  Register for an online learning session, technical demonstration, training session
                  or project guidance.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Live Session Registration"
                className="shrink-0 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-gray-300 hover:text-white hover:border-red-500/55 hover:bg-red-600/20 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/60"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </header>

            {/* MODAL BODY */}
            <div
              ref={scrollBodyRef}
              className="achievement-modal-scroll flex-1 min-h-0 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6"
            >
              {step === 'success' ? (
                <div className="py-6 sm:py-10 flex flex-col items-center text-center space-y-5 max-w-lg mx-auto">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-red-500/40 bg-red-600/15 text-red-400 shadow-[0_0_30px_rgba(220,38,38,0.28)]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                      Registration Ready!
                    </h3>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      Your registration details have been prepared successfully. Continue to WhatsApp
                      to send your request and discuss your preferred live session.
                    </p>
                  </div>

                  {popupBlocked && (
                    <div className="w-full rounded-2xl border border-amber-500/30 bg-amber-950/25 px-4 py-3 text-xs text-amber-100/95 leading-relaxed">
                      Your registration message is ready! If WhatsApp did not open automatically,
                      click the button below to open it directly.
                    </div>
                  )}

                  <div className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left text-xs text-gray-400 space-y-1">
                    <p>
                      <span className="text-gray-200 font-semibold">Topic:</span> {formData.topic}
                    </p>
                    <p>
                      <span className="text-gray-200 font-semibold">Session Type:</span>{' '}
                      {formData.sessionType}
                    </p>
                    {formData.preferredDate && (
                      <p>
                        <span className="text-gray-200 font-semibold">Preferred Date:</span>{' '}
                        {formData.preferredDate}{' '}
                        <span className="text-gray-500">(subject to confirmation)</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full pt-2">
                    <a
                      href={preparedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-red w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider text-white transition-all hover:-translate-y-0.5"
                    >
                      <MessageCircle className="w-4 h-4" />
                      {popupBlocked ? 'OPEN WHATSAPP' : 'CONTINUE ON WHATSAPP'}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setStep('form')}
                      className="glass glass-hover w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-200 hover:text-white transition-all cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 text-red-400" />
                      BACK TO FORM
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* A. Personal Information */}
                  <fieldset className="space-y-4">
                    <legend className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white mb-2">
                      <span className="h-3.5 w-1 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.85)]" />
                      Personal Information
                    </legend>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="live-session-fullName" className={labelClass}>
                          FULL NAME <span className="text-red-400">*</span>
                        </label>
                        <input
                          ref={firstInputRef}
                          id="live-session-fullName"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => handleFieldChange('fullName', e.target.value)}
                          onBlur={() => handleFieldBlur('fullName')}
                          placeholder="Enter your full name"
                          aria-invalid={Boolean(errors.fullName && (touched.fullName || submitAttempted))}
                          aria-describedby={errors.fullName ? 'live-session-fullName-error' : undefined}
                          className={inputClass('fullName')}
                        />
                        {renderError('fullName')}
                      </div>

                      <div>
                        <label htmlFor="live-session-whatsappNumber" className={labelClass}>
                          WHATSAPP NUMBER <span className="text-red-400">*</span>
                        </label>
                        <input
                          id="live-session-whatsappNumber"
                          type="tel"
                          required
                          value={formData.whatsappNumber}
                          onChange={(e) => handleFieldChange('whatsappNumber', e.target.value)}
                          onBlur={() => handleFieldBlur('whatsappNumber')}
                          placeholder="Enter your WhatsApp number"
                          aria-invalid={Boolean(
                            errors.whatsappNumber && (touched.whatsappNumber || submitAttempted)
                          )}
                          aria-describedby={
                            errors.whatsappNumber ? 'live-session-whatsappNumber-error' : undefined
                          }
                          className={inputClass('whatsappNumber')}
                        />
                        {renderError('whatsappNumber')}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="live-session-email" className={labelClass}>
                        EMAIL ADDRESS <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="live-session-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        onBlur={() => handleFieldBlur('email')}
                        placeholder="Enter your email address"
                        aria-invalid={Boolean(errors.email && (touched.email || submitAttempted))}
                        aria-describedby={errors.email ? 'live-session-email-error' : undefined}
                        className={inputClass('email')}
                      />
                      {renderError('email')}
                    </div>
                  </fieldset>

                  {/* B. Educational / Professional Information */}
                  <fieldset className="space-y-4 pt-2 border-t border-white/[0.07]">
                    <legend className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white mb-2">
                      <span className="h-3.5 w-1 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.85)]" />
                      Educational / Professional Information
                    </legend>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="live-session-background" className={labelClass}>
                          YOUR BACKGROUND <span className="text-red-400">*</span>
                        </label>
                        <select
                          id="live-session-background"
                          required
                          value={formData.background}
                          onChange={(e) => handleFieldChange('background', e.target.value)}
                          onBlur={() => handleFieldBlur('background')}
                          aria-invalid={Boolean(
                            errors.background && (touched.background || submitAttempted)
                          )}
                          aria-describedby={
                            errors.background ? 'live-session-background-error' : undefined
                          }
                          className={`${inputClass('background')} bg-[#09090d]`}
                        >
                          <option value="" className="bg-[#09090d] text-gray-400">
                            Select your background
                          </option>
                          {BACKGROUND_OPTIONS.map((opt) => (
                            <option key={opt} value={opt} className="bg-[#09090d] text-gray-100">
                              {opt}
                            </option>
                          ))}
                        </select>
                        {renderError('background')}
                      </div>

                      <div>
                        <label htmlFor="live-session-institution" className={labelClass}>
                          COLLEGE / COMPANY
                        </label>
                        <input
                          id="live-session-institution"
                          type="text"
                          value={formData.institution}
                          onChange={(e) => handleFieldChange('institution', e.target.value)}
                          placeholder="Enter your college, university or company name"
                          className={inputClass('institution')}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="live-session-course" className={labelClass}>
                        COURSE / DEPARTMENT / PROFESSION
                      </label>
                      <input
                        id="live-session-course"
                        type="text"
                        value={formData.course}
                        onChange={(e) => handleFieldChange('course', e.target.value)}
                        placeholder="Enter your course, department or profession"
                        className={inputClass('course')}
                      />
                    </div>
                  </fieldset>

                  {/* C. Session Information */}
                  <fieldset className="space-y-4 pt-2 border-t border-white/[0.07]">
                    <legend className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white mb-2">
                      <span className="h-3.5 w-1 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.85)]" />
                      Session Information
                    </legend>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="live-session-topic" className={labelClass}>
                          WHAT ARE YOU INTERESTED IN LEARNING?{' '}
                          <span className="text-red-400">*</span>
                        </label>
                        <select
                          id="live-session-topic"
                          required
                          value={formData.topic}
                          onChange={(e) => handleFieldChange('topic', e.target.value)}
                          onBlur={() => handleFieldBlur('topic')}
                          aria-invalid={Boolean(errors.topic && (touched.topic || submitAttempted))}
                          aria-describedby={errors.topic ? 'live-session-topic-error' : undefined}
                          className={`${inputClass('topic')} bg-[#09090d]`}
                        >
                          <option value="" className="bg-[#09090d] text-gray-400">
                            Select a topic
                          </option>
                          {TOPIC_OPTIONS.map((opt) => (
                            <option key={opt} value={opt} className="bg-[#09090d] text-gray-100">
                              {opt}
                            </option>
                          ))}
                        </select>
                        {renderError('topic')}
                      </div>

                      <div>
                        <label htmlFor="live-session-skillLevel" className={labelClass}>
                          CURRENT SKILL LEVEL <span className="text-red-400">*</span>
                        </label>
                        <select
                          id="live-session-skillLevel"
                          required
                          value={formData.skillLevel}
                          onChange={(e) => handleFieldChange('skillLevel', e.target.value)}
                          onBlur={() => handleFieldBlur('skillLevel')}
                          aria-invalid={Boolean(
                            errors.skillLevel && (touched.skillLevel || submitAttempted)
                          )}
                          aria-describedby={
                            errors.skillLevel ? 'live-session-skillLevel-error' : undefined
                          }
                          className={`${inputClass('skillLevel')} bg-[#09090d]`}
                        >
                          <option value="" className="bg-[#09090d] text-gray-400">
                            Select your skill level
                          </option>
                          {SKILL_LEVEL_OPTIONS.map((opt) => (
                            <option key={opt} value={opt} className="bg-[#09090d] text-gray-100">
                              {opt}
                            </option>
                          ))}
                        </select>
                        {renderError('skillLevel')}
                      </div>

                      <div>
                        <label htmlFor="live-session-sessionType" className={labelClass}>
                          TYPE OF SESSION <span className="text-red-400">*</span>
                        </label>
                        <select
                          id="live-session-sessionType"
                          required
                          value={formData.sessionType}
                          onChange={(e) => handleFieldChange('sessionType', e.target.value)}
                          onBlur={() => handleFieldBlur('sessionType')}
                          aria-invalid={Boolean(
                            errors.sessionType && (touched.sessionType || submitAttempted)
                          )}
                          aria-describedby={
                            errors.sessionType ? 'live-session-sessionType-error' : undefined
                          }
                          className={`${inputClass('sessionType')} bg-[#09090d]`}
                        >
                          <option value="" className="bg-[#09090d] text-gray-400">
                            Select session type
                          </option>
                          {SESSION_TYPE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt} className="bg-[#09090d] text-gray-100">
                              {opt}
                            </option>
                          ))}
                        </select>
                        {renderError('sessionType')}
                      </div>

                      <div>
                        <label htmlFor="live-session-preferredDate" className={labelClass}>
                          PREFERRED SESSION DATE
                        </label>
                        <div className="relative">
                          <input
                            id="live-session-preferredDate"
                            type="date"
                            min={todayISO}
                            value={formData.preferredDate}
                            onChange={(e) => handleFieldChange('preferredDate', e.target.value)}
                            onBlur={() => handleFieldBlur('preferredDate')}
                            aria-invalid={Boolean(
                              errors.preferredDate && (touched.preferredDate || submitAttempted)
                            )}
                            aria-describedby={
                              errors.preferredDate
                                ? 'live-session-preferredDate-error'
                                : 'live-session-preferredDate-hint'
                            }
                            className={`${inputClass('preferredDate')} [color-scheme:dark]`}
                          />
                        </div>
                        <p
                          id="live-session-preferredDate-hint"
                          className="mt-1 flex items-center gap-1 text-[11px] text-gray-500"
                        >
                          <Calendar className="w-3 h-3 text-red-400 shrink-0" />
                          Preferred date only; final schedule will be confirmed on WhatsApp.
                        </p>
                        {renderError('preferredDate')}
                      </div>
                    </div>
                  </fieldset>

                  {/* D. Additional Information */}
                  <fieldset className="space-y-3 pt-2 border-t border-white/[0.07]">
                    <legend className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white mb-1">
                      <span className="h-3.5 w-1 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.85)]" />
                      Additional Information
                    </legend>

                    <div>
                      <label htmlFor="live-session-additionalDetails" className={labelClass}>
                        WHAT WOULD YOU LIKE TO LEARN?
                      </label>
                      <textarea
                        id="live-session-additionalDetails"
                        rows={4}
                        value={formData.additionalDetails}
                        onChange={(e) => handleFieldChange('additionalDetails', e.target.value)}
                        placeholder="Tell us about your learning goals, project requirements, doubts or topics you would like to discuss during the session."
                        className={`${inputClass('additionalDetails')} resize-none`}
                      />
                    </div>
                  </fieldset>

                  {/* Submit Footer inside form */}
                  <div className="pt-3 border-t border-white/[0.08] flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] px-5 py-3 text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-white transition-all cursor-pointer"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      className="glass-red w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider text-white cursor-pointer hover:-translate-y-0.5 transition-all"
                    >
                      <Send className="w-4 h-4" />
                      SUBMIT REGISTRATION
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
