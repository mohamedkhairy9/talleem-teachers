import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { absencesService } from '../services';
import type { StudentAbsencesFilters, StudentAbsencesResponse, AbsenceCounts } from '../types';
import { computeAbsenceSummary } from '../utils/absenceStats';

export const STUDENT_ABSENCES_QUERY_KEY = ['student', 'absences'];

function normalizeResponse(data: StudentAbsencesResponse | undefined): {
    list: import('../types').AbsenceRecord[];
    counts: AbsenceCounts | null;
} {
    if (!data?.data) return { list: [], counts: null };
    const raw = data.data;
    if (Array.isArray(raw)) {
        return { list: raw, counts: null };
    }
    return {
        list: raw.data ?? [],
        counts: raw.counts ?? null
    };
}

export function useStudentAbsences(filters?: StudentAbsencesFilters) {
    const query = useQuery({
        queryKey: [...STUDENT_ABSENCES_QUERY_KEY, filters],
        queryFn: () => absencesService.getAbsences(filters)
    });

    const { list, counts } = useMemo(
        () => normalizeResponse(query.data),
        [query.data]
    );

    const summary = useMemo(() => {
        if (counts) {
            return {
                withoutExcuse: counts.without_excuse,
                totalDays: counts.all,
                withExcuse: counts.with_excuse,
                forceMajeure: counts.force_majeure
            };
        }
        const s = computeAbsenceSummary(list);
        return {
            ...s,
            forceMajeure: list.filter((r) => r.absence_type === 'force_majeure').length
        };
    }, [counts, list]);

    return {
        ...query,
        list,
        counts,
        summary,
        apiFilters: query.data?.filters
    };
}
