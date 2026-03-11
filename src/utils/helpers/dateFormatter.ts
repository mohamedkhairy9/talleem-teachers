import type { AppDate, DateFormatPreference } from '@/globals/types';
import { useDateFormatStore } from '@/stores/dateFormat.store';

export function isAppDate(value: AppDate | string | Date | null | undefined): value is AppDate {
    return (
        value != null &&
        typeof value === 'object' &&
        'gregorian' in value &&
        typeof (value as AppDate).gregorian === 'string' &&
        'hijri' in value &&
        'hijri_indic' in value
    );
}

export function getGregorianDate(value: AppDate | string | null | undefined): string {
    if (!value) return '';
    if (isAppDate(value)) return value.gregorian;
    return typeof value === 'string' ? value : '';
}

export function formatDate(date: string | Date | null | undefined): string {
    if (!date) return '-';
    try {
        const dateObj = typeof date === 'string' ? new Date(date) : date;
        if (isNaN(dateObj.getTime())) return '-';
        const day = String(dateObj.getDate()).padStart(2, '0');
        const month = String(dateObj.getMonth() + 1).padStart(2, '0');
        const year = dateObj.getFullYear();
        return `${day}/${month}/${year}`;
    } catch {
        return '-';
    }
}

export function getDisplayDate(
    value: AppDate | string | Date | null | undefined,
    format?: DateFormatPreference
): string {
    if (value == null) return '-';
    if (isAppDate(value)) {
        const preferred = format ?? useDateFormatStore.getState().dateFormat;
        const out = value[preferred];
        return out ?? value.gregorian ?? '-';
    }
    if (typeof value === 'string') return formatDate(value);
    return formatDate(value);
}

export function normalizeDate(dateStr: string): string {
    if (!dateStr) return dateStr;
    if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    return date.toISOString().split('T')[0];
}

/** Time at end of display string: HH:MM or HH:MM:SS (ASCII or Arabic numerals) */
const TIME_AT_END_REGEX = /\s+([\d\u0660-\u0669]{1,2}:[\d\u0660-\u0669]{2}(?::[\d\u0660-\u0669]{2})?)\s*$/;

export function formatTimePart(timeStr: string | undefined): string {
    if (!timeStr) return '-';
    const parts = timeStr.split(':');
    if (parts.length >= 2) return `${parts[0].trim()}:${parts[1].trim()}`;
    return timeStr;
}

/**
 * Split a date value into date line and time line for two-line table display.
 */
export function getDateAndTimeLines(
    value: AppDate | string | Date | null | undefined,
    format?: DateFormatPreference
): { dateLine: string; timeLine: string } {
    const displayStr = getDisplayDate(value, format);
    if (!displayStr || displayStr === '-') return { dateLine: '-', timeLine: '-' };
    const timeMatch = displayStr.match(TIME_AT_END_REGEX);
    if (timeMatch) {
        const timePart = timeMatch[1];
        const datePart = displayStr.slice(0, timeMatch.index).trim();
        return { dateLine: datePart || '-', timeLine: formatTimePart(timePart) };
    }
    return { dateLine: displayStr, timeLine: '-' };
}
