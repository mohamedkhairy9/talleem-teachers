import { useQuery } from '@tanstack/react-query';
import { studentWarningsService } from '../services';
import type { StudentWarningsListParams } from '../types';

export const STUDENT_WARNINGS_QUERY_KEY = ['student', 'warnings'];

export function useStudentWarnings(params: StudentWarningsListParams = {}) {
    const query = useQuery({
        queryKey: [...STUDENT_WARNINGS_QUERY_KEY, params],
        queryFn: () => studentWarningsService.getWarnings(params)
    });

    const data = query.data;
    const list = data?.data ?? [];
    const meta = data?.meta;

    return {
        ...query,
        list,
        meta
    };
}
