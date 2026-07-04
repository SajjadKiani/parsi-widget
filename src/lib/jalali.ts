import { toJalaali } from 'jalaali-js';

const JALALI_MONTHS = [
  'فروردین',
  'اردیبهشت',
  'خرداد',
  'تیر',
  'مرداد',
  'شهریور',
  'مهر',
  'آبان',
  'آذر',
  'دی',
  'بهمن',
  'اسفند',
];

// Saturday-first week, matching the Iranian calendar.
const JALALI_WEEKDAYS = [
  'یکشنبه',
  'دوشنبه',
  'سه‌شنبه',
  'چهارشنبه',
  'پنجشنبه',
  'جمعه',
  'شنبه',
];

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toFarsiDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => FA_DIGITS[Number(d)]);
}

export interface JalaliDate {
  /** e.g. "شنبه" */
  weekday: string;
  /** e.g. "۱۴" */
  day: string;
  /** e.g. "تیر" */
  month: string;
  /** e.g. "۱۴۰۳" */
  year: string;
  /** e.g. "۱۴ تیر ۱۴۰۳" */
  full: string;
}

export function getJalaliDate(date: Date = new Date()): JalaliDate {
  const { jy, jm, jd } = toJalaali(date);
  const weekday = JALALI_WEEKDAYS[date.getDay()];
  const month = JALALI_MONTHS[jm - 1];
  const day = toFarsiDigits(jd);
  const year = toFarsiDigits(jy);
  return {
    weekday,
    day,
    month,
    year,
    full: `${day} ${month} ${year}`,
  };
}
