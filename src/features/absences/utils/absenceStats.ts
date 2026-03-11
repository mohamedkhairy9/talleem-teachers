import type { AbsenceRecord } from '../types';

export interface AbsenceSummary {
    withoutExcuse: number;
    totalDays: number;
    withExcuse: number;
    forceMajeure: number;
}

export function computeAbsenceSummary(list: AbsenceRecord[]): AbsenceSummary {
    let withExcuse = 0;
    let withoutExcuse = 0;
    let forceMajeure = 0;
    for (const r of list) {
        if (r.absence_type === 'with_excuse') withExcuse++;
        else if (r.absence_type === 'force_majeure') forceMajeure++;
        else withoutExcuse++;
    }
    return {
        withoutExcuse,
        totalDays: list.length,
        withExcuse,
        forceMajeure
    };
}
