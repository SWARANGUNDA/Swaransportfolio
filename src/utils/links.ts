/**
 * Safe URL validation and external link utilities.
 */

export const isSafeExternalUrl = (url?: string): url is string => {
  if (!url || typeof url !== 'string') return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
};

export const isValidEmail = (email: string): boolean => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
};

export const getProjectHash = (slug: string): string => `#project/${slug}`;
export const getSectionHash = (id: string): string => `#${id}`;
