import { SITE } from './portfolioData';

/**
 * Centralized WhatsApp destination number for Live Session Registrations.
 * Reuses the verified portfolio number from SITE.phone (country code included, digits only).
 */
export const LIVE_SESSION_WHATSAPP_NUMBER = SITE.phone.replace(/\D/g, '');

export const BACKGROUND_OPTIONS = [
  'School Student',
  'Diploma Student',
  'Undergraduate Student',
  'Postgraduate Student',
  'Working Professional',
  'Faculty / Educator',
  'Other',
] as const;

export const TOPIC_OPTIONS = [
  'SolidWorks',
  'AutoCAD',
  'CAD Design',
  'Mechanical Design',
  'Technical Drawing',
  'CAM Simulation',
  'Engineering Projects',
  'Patent Drafting and Documentation',
  'Project Development',
  'Career and Skill Guidance',
  'Other',
] as const;

export const SKILL_LEVEL_OPTIONS = [
  'Beginner',
  'Intermediate',
  'Advanced',
  'No Previous Experience',
] as const;

export const SESSION_TYPE_OPTIONS = [
  'Free Demo Session',
  'Individual Training',
  'Group Training',
  'Project Guidance',
  'Technical Consultation',
  'Career / Skill Guidance',
  'Other',
] as const;
