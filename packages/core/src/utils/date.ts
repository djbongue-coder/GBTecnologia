// Date utilities

/**
 * Format a date to a string
 * @param date - Date to format
 * @param format - Format string (default: YYYY-MM-DD)
 * @returns Formatted date string
 */
export function formatDate(date: Date | string, format: string = 'YYYY-MM-DD'): string {
  const d = new Date(date);
  
  const pad = (num: number) => num.toString().padStart(2, '0');
  
  const replacements: Record<string, () => string> = {
    YYYY: () => d.getFullYear().toString(),
    MM: () => pad(d.getMonth() + 1),
    DD: () => pad(d.getDate()),
    HH: () => pad(d.getHours()),
    mm: () => pad(d.getMinutes()),
    ss: () => pad(d.getSeconds()),
    SSS: () => d.getMilliseconds().toString().padStart(3, '0'),
  };
  
  return format.replace(/YYYY|MM|DD|HH|mm|ss|SSS/g, (match) => replacements[match]());
}

/**
 * Get the difference between two dates in days
 * @param date1 - First date
 * @param date2 - Second date
 * @returns Difference in days
 */
export function dateDiffInDays(date1: Date | string, date2: Date | string): number {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  const diffTime = Math.abs(d2.getTime() - d1.getTime());
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Add days to a date
 * @param date - Date to add days to
 * @param days - Number of days to add
 * @returns New date
 */
export function addDays(date: Date | string, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

/**
 * Subtract days from a date
 * @param date - Date to subtract days from
 * @param days - Number of days to subtract
 * @returns New date
 */
export function subtractDays(date: Date | string, days: number): Date {
  return addDays(date, -days);
}

/**
 * Check if a date is today
 * @param date - Date to check
 * @returns True if date is today
 */
export function isToday(date: Date | string): boolean {
  const d = new Date(date);
  const today = new Date();
  return (
    d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear()
  );
}

/**
 * Check if a date is in the past
 * @param date - Date to check
 * @returns True if date is in the past
 */
export function isPast(date: Date | string): boolean {
  return new Date(date) < new Date();
}

/**
 * Check if a date is in the future
 * @param date - Date to check
 * @returns True if date is in the future
 */
export function isFuture(date: Date | string): boolean {
  return new Date(date) > new Date();
}

/**
 * Get the start of the day
 * @param date - Date to get start of
 * @returns Start of the day
 */
export function startOfDay(date: Date | string): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

/**
 * Get the end of the day
 * @param date - Date to get end of
 * @returns End of the day
 */
export function endOfDay(date: Date | string): Date {
  const d = new Date(date);
  d.setHours(23, 59, 59, 999);
  return d;
}

/**
 * Get the start of the week (Monday)
 * @param date - Date to get start of week from
 * @returns Start of the week
 */
export function startOfWeek(date: Date | string): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  return startOfDay(new Date(d.setDate(diff)));
}

/**
 * Get the end of the week (Sunday)
 * @param date - Date to get end of week from
 * @returns End of the week
 */
export function endOfWeek(date: Date | string): Date {
  return endOfDay(addDays(startOfWeek(date), 6));
}

/**
 * Get the start of the month
 * @param date - Date to get start of month from
 * @returns Start of the month
 */
export function startOfMonth(date: Date | string): Date {
  const d = new Date(date);
  return startOfDay(new Date(d.getFullYear(), d.getMonth(), 1));
}

/**
 * Get the end of the month
 * @param date - Date to get end of month from
 * @returns End of the month
 */
export function endOfMonth(date: Date | string): Date {
  const d = new Date(date);
  return endOfDay(new Date(d.getFullYear(), d.getMonth() + 1, 0));
}

/**
 * Get the start of the year
 * @param date - Date to get start of year from
 * @returns Start of the year
 */
export function startOfYear(date: Date | string): Date {
  const d = new Date(date);
  return startOfDay(new Date(d.getFullYear(), 0, 1));
}

/**
 * Get the end of the year
 * @param date - Date to get end of year from
 * @returns End of the year
 */
export function endOfYear(date: Date | string): Date {
  const d = new Date(date);
  return endOfDay(new Date(d.getFullYear(), 11, 31));
}

/**
 * Get the current timestamp
 * @returns Current timestamp
 */
export function now(): Date {
  return new Date();
}

/**
 * Get the current ISO string
 * @returns Current ISO string
 */
export function nowISO(): string {
  return new Date().toISOString();
}

/**
 * Parse a date string to Date object
 * @param dateString - Date string to parse
 * @returns Date object
 */
export function parseDate(dateString: string): Date {
  return new Date(dateString);
}

/**
 * Check if a date is valid
 * @param date - Date to check
 * @returns True if date is valid
 */
export function isValidDate(date: Date | string): boolean {
  const d = new Date(date);
  return !isNaN(d.getTime());
}

/**
 * Get the age from a date of birth
 * @param dateOfBirth - Date of birth
 * @returns Age in years
 */
export function getAge(dateOfBirth: Date | string): number {
  const dob = new Date(dateOfBirth);
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  
  return age;
}

/**
 * Get the day of the week name
 * @param date - Date to get day name from
 * @param locale - Locale (default: pt-BR)
 * @returns Day name
 */
export function getDayName(date: Date | string, locale: string = 'pt-BR'): string {
  const d = new Date(date);
  return d.toLocaleDateString(locale, { weekday: 'long' });
}

/**
 * Get the month name
 * @param date - Date to get month name from
 * @param locale - Locale (default: pt-BR)
 * @returns Month name
 */
export function getMonthName(date: Date | string, locale: string = 'pt-BR'): string {
  const d = new Date(date);
  return d.toLocaleDateString(locale, { month: 'long' });
}

/**
 * Get the formatted date with locale
 * @param date - Date to format
 * @param locale - Locale (default: pt-BR)
 * @returns Formatted date string
 */
export function formatDateLocale(date: Date | string, locale: string = 'pt-BR'): string {
  const d = new Date(date);
  return d.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Get the formatted date and time with locale
 * @param date - Date to format
 * @param locale - Locale (default: pt-BR)
 * @returns Formatted date and time string
 */
export function formatDateTimeLocale(date: Date | string, locale: string = 'pt-BR'): string {
  const d = new Date(date);
  return d.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}
