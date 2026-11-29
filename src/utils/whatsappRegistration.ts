import { LIVE_SESSION_WHATSAPP_NUMBER } from '../data/liveSessionData';

export interface LiveSessionFormData {
  fullName: string;
  whatsappNumber: string;
  email: string;
  background: string;
  institution: string;
  course: string;
  topic: string;
  skillLevel: string;
  sessionType: string;
  preferredDate: string;
  additionalDetails: string;
}

/**
 * Returns local YYYY-MM-DD for enforcing non-past dates in the date picker.
 */
export function getTodayLocalISO(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Formats a YYYY-MM-DD date into a readable string, preserving raw input if unexpected.
 */
function formatPreferredDate(isoDate: string): string {
  const trimmed = isoDate.trim();
  if (!trimmed) return '';
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) return trimmed;
  const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  if (Number.isNaN(date.getTime())) return trimmed;
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Builds the dynamically formatted WhatsApp registration message,
 * omitting any optional fields left empty by the visitor.
 */
export function buildLiveSessionWhatsAppMessage(data: LiveSessionFormData): string {
  const lines: string[] = [
    'Hello! I would like to register for an online live session.',
    '',
    '*LIVE SESSION REGISTRATION*',
    '',
    '*Personal Information*',
    '',
    `Name: ${data.fullName.trim()}`,
    `WhatsApp: ${data.whatsappNumber.trim()}`,
    `Email: ${data.email.trim()}`,
    '',
    '*Background*',
    '',
    `Background: ${data.background.trim()}`,
  ];

  const institution = data.institution.trim();
  if (institution) {
    lines.push(`Institution/Company: ${institution}`);
  }

  const course = data.course.trim();
  if (course) {
    lines.push(`Course/Department/Profession: ${course}`);
  }

  lines.push(
    '',
    '*Session Details*',
    '',
    `Interested Topic: ${data.topic.trim()}`,
    `Skill Level: ${data.skillLevel.trim()}`,
    `Session Type: ${data.sessionType.trim()}`
  );

  const preferredDate = formatPreferredDate(data.preferredDate);
  if (preferredDate) {
    lines.push(`Preferred Date: ${preferredDate}`);
  }

  const additionalDetails = data.additionalDetails.trim();
  if (additionalDetails) {
    lines.push('', '*Additional Details*', '', additionalDetails);
  }

  lines.push(
    '',
    'I would like to discuss the session and confirm the schedule.',
    '',
    'Thank you!'
  );

  return lines.join('\n');
}

/**
 * Creates a Click-to-Chat WhatsApp URL using encodeURIComponent and digits-only phone config.
 */
export function buildLiveSessionWhatsAppUrl(data: LiveSessionFormData): string {
  const phoneDigits = LIVE_SESSION_WHATSAPP_NUMBER.replace(/\D/g, '');
  const message = buildLiveSessionWhatsAppMessage(data);
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}
