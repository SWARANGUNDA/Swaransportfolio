import { portfolioData } from '../data/portfolioData';
import { isValidEmail } from '../utils/links';

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot?: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const MAX_NAME_LENGTH = 100;
export const MAX_MESSAGE_LENGTH = 2000;

export const validateContactPayload = (payload: ContactPayload): ContactValidationErrors => {
  const errors: ContactValidationErrors = {};
  const trimmedName = payload.name.trim();
  const trimmedEmail = payload.email.trim();
  const trimmedMessage = payload.message.trim();

  if (!trimmedName || trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  } else if (trimmedName.length > MAX_NAME_LENGTH) {
    errors.name = `Name must be under ${MAX_NAME_LENGTH} characters.`;
  }

  if (!trimmedEmail || !isValidEmail(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!trimmedMessage || trimmedMessage.length < 10) {
    errors.message = 'Please include a short message (at least 10 characters).';
  } else if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
    errors.message = `Message must be under ${MAX_MESSAGE_LENGTH} characters.`;
  }

  return errors;
};

export interface ContactResult {
  ok: boolean;
  error?: string;
}

/**
 * Submits the contact message to the configured public endpoint (Formspree / Web3Forms / serverless).
 * Never fakes success with a timer.
 */
export const submitContactMessage = async (payload: ContactPayload): Promise<ContactResult> => {
  // Honeypot check (silent rejection for bots)
  if (payload.honeypot && payload.honeypot.trim().length > 0) {
    return { ok: false, error: 'Submission could not be verified.' };
  }

  const endpoint = portfolioData.site.contactEndpoint;
  if (!portfolioData.site.contactEnabled || !endpoint) {
    return {
      ok: false,
      error: 'Direct form submission is not configured yet. Please email me directly or copy my email address.',
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name.trim(),
        email: payload.email.trim(),
        subject: payload.subject.trim() || 'Portfolio Inquiry',
        message: payload.message.trim(),
      }),
    });

    if (!response.ok) {
      let detail = `Server returned status ${response.status}.`;
      try {
        const data = await response.json();
        if (data?.error) detail = String(data.error);
        else if (data?.message) detail = String(data.message);
      } catch {
        // Ignore non-JSON error body
      }
      return { ok: false, error: `Could not send message: ${detail} Please try again or email directly.` };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: 'Network error while sending your message. Please retry or reach out directly via email.',
    };
  }
};
