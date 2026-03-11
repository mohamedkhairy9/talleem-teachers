export interface BilingualText {
    ar?: string;
    en?: string;
}

/** Halaqa can be a simple bilingual name or an object with id and name */
export type HalaqaValue = BilingualText | { id?: number; name: BilingualText };

/** Attendance type can be a simple bilingual name or an object with id, name, with_excuse */
export type AttendanceTypeValue =
    | BilingualText
    | { id?: number; name: BilingualText; with_excuse?: boolean };

export interface AbsenceRecord {
    date: string;
    time: string;
    halaqa: HalaqaValue;
    activity: string;
    absence_type: 'with_excuse' | 'without_excuse' | 'force_majeure';
    attendance_type: AttendanceTypeValue;
    special_reason?: string | null;
    plan_day?: string | null;
    grade?: string | null;
    notes?: string | null;
    image_url?: string;
}

export type AbsenceFilterType = 'all' | 'with_excuse' | 'without_excuse' | 'force_majeure';

export interface StudentAbsencesFilters {
    type?: AbsenceFilterType;
}

export interface AbsenceCounts {
    all: number;
    with_excuse: number;
    without_excuse: number;
    force_majeure: number;
}

/** When type filter is applied, API returns { counts, data } */
export interface StudentAbsencesDataWrapped {
    counts: AbsenceCounts;
    data: AbsenceRecord[];
}

/** Response: data is either array (no filter) or wrapped { counts, data } (with filter) */
export interface StudentAbsencesResponse {
    filters: StudentAbsencesFilters;
    data: AbsenceRecord[] | StudentAbsencesDataWrapped;
}
