// String utilities

/**
 * Capitalize the first letter of a string
 * @param str - String to capitalize
 * @returns Capitalized string
 */
export function capitalize(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Capitalize each word in a string
 * @param str - String to capitalize each word
 * @returns String with each word capitalized
 */
export function capitalizeWords(str: string): string {
  if (!str) return str;
  return str.split(' ').map(capitalize).join(' ');
}

/**
 * Convert a string to lowercase
 * @param str - String to convert
 * @returns Lowercase string
 */
export function toLowerCase(str: string): string {
  return str?.toLowerCase() || '';
}

/**
 * Convert a string to uppercase
 * @param str - String to convert
 * @returns Uppercase string
 */
export function toUpperCase(str: string): string {
  return str?.toUpperCase() || '';
}

/**
 * Trim whitespace from both ends of a string
 * @param str - String to trim
 * @returns Trimmed string
 */
export function trim(str: string): string {
  return str?.trim() || '';
}

/**
 * Trim whitespace from the start of a string
 * @param str - String to trim
 * @returns Trimmed string
 */
export function trimStart(str: string): string {
  return str?.trimStart() || '';
}

/**
 * Trim whitespace from the end of a string
 * @param str - String to trim
 * @returns Trimmed string
 */
export function trimEnd(str: string): string {
  return str?.trimEnd() || '';
}

/**
 * Check if a string is empty or whitespace only
 * @param str - String to check
 * @returns True if string is empty or whitespace only
 */
export function isEmpty(str: string): boolean {
  return !str || str.trim() === '';
}

/**
 * Check if a string is not empty
 * @param str - String to check
 * @returns True if string is not empty
 */
export function isNotEmpty(str: string): boolean {
  return !isEmpty(str);
}

/**
 * Check if a string contains another string
 * @param str - String to search in
 * @param search - String to search for
 * @param caseSensitive - Whether to perform case sensitive search (default: false)
 * @returns True if string contains the search string
 */
export function contains(str: string, search: string, caseSensitive: boolean = false): boolean {
  if (!str || !search) return false;
  if (caseSensitive) {
    return str.includes(search);
  }
  return str.toLowerCase().includes(search.toLowerCase());
}

/**
 * Check if a string starts with another string
 * @param str - String to search in
 * @param search - String to search for
 * @param caseSensitive - Whether to perform case sensitive search (default: false)
 * @returns True if string starts with the search string
 */
export function startsWith(str: string, search: string, caseSensitive: boolean = false): boolean {
  if (!str || !search) return false;
  if (caseSensitive) {
    return str.startsWith(search);
  }
  return str.toLowerCase().startsWith(search.toLowerCase());
}

/**
 * Check if a string ends with another string
 * @param str - String to search in
 * @param search - String to search for
 * @param caseSensitive - Whether to perform case sensitive search (default: false)
 * @returns True if string ends with the search string
 */
export function endsWith(str: string, search: string, caseSensitive: boolean = false): boolean {
  if (!str || !search) return false;
  if (caseSensitive) {
    return str.endsWith(search);
  }
  return str.toLowerCase().endsWith(search.toLowerCase());
}

/**
 * Replace all occurrences of a substring in a string
 * @param str - String to replace in
 * @param search - String to search for
 * @param replace - String to replace with
 * @param caseSensitive - Whether to perform case sensitive replacement (default: false)
 * @returns String with replacements
 */
export function replaceAll(
  str: string,
  search: string,
  replace: string,
  caseSensitive: boolean = false
): string {
  if (!str || !search) return str;
  
  if (caseSensitive) {
    return str.split(search).join(replace);
  }
  
  const regex = new RegExp(escapeRegExp(search), 'gi');
  return str.replace(regex, replace);
}

/**
 * Escape special regex characters in a string
 * @param str - String to escape
 * @returns Escaped string
 */
export function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Generate a random string
 * @param length - Length of the string (default: 10)
 * @param includeNumbers - Whether to include numbers (default: true)
 * @param includeSpecialChars - Whether to include special characters (default: false)
 * @returns Random string
 */
export function randomString(
  length: number = 10,
  includeNumbers: boolean = true,
  includeSpecialChars: boolean = false
): string {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const specialChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
  
  let allChars = chars;
  if (includeNumbers) allChars += numbers;
  if (includeSpecialChars) allChars += specialChars;
  
  let result = '';
  for (let i = 0; i < length; i++) {
    result += allChars.charAt(Math.floor(Math.random() * allChars.length));
  }
  
  return result;
}

/**
 * Generate a slug from a string
 * @param str - String to convert to slug
 * @returns Slug string
 */
export function slugify(str: string): string {
  if (!str) return '';
  
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Truncate a string to a specified length
 * @param str - String to truncate
 * @param length - Maximum length
 * @param suffix - Suffix to add if truncated (default: '...')
 * @returns Truncated string
 */
export function truncate(str: string, length: number, suffix: string = '...'): string {
  if (!str) return '';
  if (str.length <= length) return str;
  return str.slice(0, length - suffix.length) + suffix;
}

/**
 * Pad a string to a specified length
 * @param str - String to pad
 * @param length - Target length
 * @param padChar - Character to pad with (default: ' ')
 * @param padStart - Whether to pad at the start (default: false)
 * @returns Padded string
 */
export function pad(
  str: string,
  length: number,
  padChar: string = ' ',
  padStart: boolean = false
): string {
  if (!str) return '';
  const padLength = Math.max(0, length - str.length);
  const padding = padChar.repeat(padLength);
  return padStart ? padding + str : str + padding;
}

/**
 * Repeat a string
 * @param str - String to repeat
 * @param count - Number of times to repeat
 * @returns Repeated string
 */
export function repeat(str: string, count: number): string {
  if (!str || count <= 0) return '';
  return str.repeat(count);
}

/**
 * Reverse a string
 * @param str - String to reverse
 * @returns Reversed string
 */
export function reverse(str: string): string {
  return str.split('').reverse().join('');
}

/**
 * Check if a string is a valid email
 * @param email - Email to validate
 * @returns True if email is valid
 */
export function isValidEmail(email: string): boolean {
  if (!email) return false;
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

/**
 * Check if a string is a valid phone number (Brazilian format)
 * @param phone - Phone number to validate
 * @returns True if phone is valid
 */
export function isValidPhone(phone: string): boolean {
  if (!phone) return false;
  // Remove all non-digit characters
  const digits = phone.replace(/\D/g, '');
  // Brazilian phone numbers have 10 or 11 digits
  return digits.length >= 10 && digits.length <= 11;
}

/**
 * Format a phone number (Brazilian format)
 * @param phone - Phone number to format
 * @returns Formatted phone number
 */
export function formatPhone(phone: string): string {
  if (!phone) return '';
  // Remove all non-digit characters
  const digits = phone.replace(/\D/g, '');
  
  if (digits.length === 11) {
    // Format with DDD: (XX) XXXXX-XXXX
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  } else if (digits.length === 10) {
    // Format without DDD: XXXX-XXXX or (XX) XXXX-XXXX
    return digits.length === 10 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : phone;
  }
  
  return phone;
}

/**
 * Check if a string is a valid CPF (Brazilian ID)
 * @param cpf - CPF to validate
 * @returns True if CPF is valid
 */
export function isValidCPF(cpf: string): boolean {
  if (!cpf) return false;
  
  // Remove all non-digit characters
  const digits = cpf.replace(/\D/g, '');
  
  // CPF must have 11 digits
  if (digits.length !== 11) return false;
  
  // Check for invalid patterns
  if (/^(\d)\1{10}$/.test(digits)) return false;
  
  // Validate CPF
  let sum = 0;
  let remainder: number;
  
  for (let i = 1; i <= 9; i++) {
    sum += parseInt(digits[i - 1]) * (11 - i);
  }
  
  remainder = (sum * 10) % 11;
  if (remainder === 10) remainder = 0;
  if (remainder !== parseInt(digits[9])) return false;
  
  sum = 0;
  for (let i = 1; i <= 10; i++) {
    sum += parseInt(digits[i - 1]) * (12 - i);
  }
  
  remainder = (sum * 10) % 11;
  if (remainder === 10) remainder = 0;
  if (remainder !== parseInt(digits[10])) return false;
  
  return true;
}

/**
 * Format a CPF (Brazilian ID)
 * @param cpf - CPF to format
 * @returns Formatted CPF
 */
export function formatCPF(cpf: string): string {
  if (!cpf) return '';
  // Remove all non-digit characters
  const digits = cpf.replace(/\D/g, '');
  return digits.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4');
}

/**
 * Check if a string is a valid CNPJ (Brazilian Company ID)
 * @param cnpj - CNPJ to validate
 * @returns True if CNPJ is valid
 */
export function isValidCNPJ(cnpj: string): boolean {
  if (!cnpj) return false;
  
  // Remove all non-digit characters
  const digits = cnpj.replace(/\D/g, '');
  
  // CNPJ must have 14 digits
  if (digits.length !== 14) return false;
  
  // Check for invalid patterns
  if (/^(\d)\1{13}$/.test(digits)) return false;
  
  // Validate CNPJ
  const weights = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += parseInt(digits[i]) * weights[i + 1];
  }
  
  let remainder = (sum % 11) < 2 ? 0 : 11 - (sum % 11);
  if (remainder !== parseInt(digits[12])) return false;
  
  sum = 0;
  for (let i = 0; i < 13; i++) {
    sum += parseInt(digits[i]) * weights[i];
  }
  
  remainder = (sum % 11) < 2 ? 0 : 11 - (sum % 11);
  if (remainder !== parseInt(digits[13])) return false;
  
  return true;
}

/**
 * Format a CNPJ (Brazilian Company ID)
 * @param cnpj - CNPJ to format
 * @returns Formatted CNPJ
 */
export function formatCNPJ(cnpj: string): string {
  if (!cnpj) return '';
  // Remove all non-digit characters
  const digits = cnpj.replace(/\D/g, '');
  return digits.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5');
}

/**
 * Mask a string with a pattern
 * @param value - Value to mask
 * @param pattern - Pattern to apply (e.g., '999.999.999-99')
 * @returns Masked string
 */
export function mask(value: string, pattern: string): string {
  if (!value) return '';
  
  let i = 0;
  let result = '';
  
  for (const char of pattern) {
    if (char === '9' && i < value.length) {
      result += value[i++];
    } else if (char !== '9') {
      result += char;
    }
  }
  
  return result;
}

/**
 * Unmask a string
 * @param value - Masked value
 * @returns Unmasked string
 */
export function unmask(value: string): string {
  if (!value) return '';
  return value.replace(/\D/g, '');
}
