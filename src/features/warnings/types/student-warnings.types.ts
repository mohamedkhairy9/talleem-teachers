import type { AppDate } from '@/globals/types';

export interface BilingualName {
    en?: string;
    ar?: string;
}

export interface StudentWarningBranch {
    id: number;
    name: BilingualName;
    city_id?: number;
    neighborhood_id?: number;
    code?: number;
    status?: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface StudentWarningProgram {
    id: number;
    name: BilingualName;
    code?: number;
    status?: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface StudentWarningReason {
    id: number;
    name: BilingualName;
    main_program_id?: number;
    status?: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface StudentWarningEntity {
    id: number;
    name: BilingualName;
    status?: string;
    [key: string]: unknown;
}

export interface StudentWarningStudent {
    id: number;
    name: BilingualName;
    user_id?: number;
    branch_id?: number;
    entity_id?: number;
    entity?: StudentWarningEntity;
    [key: string]: unknown;
}

export interface StudentWarningCreatedBy {
    id: number;
    name: BilingualName;
    role?: string;
}

export interface StudentWarningResponse {
    id: number;
    branch: StudentWarningBranch;
    program: StudentWarningProgram;
    student: StudentWarningStudent;
    warning_reason: StudentWarningReason;
    warning_type: 'student' | 'teacher' | 'entity';
    date: AppDate;
    note: string;
    status: boolean;
    created_by: StudentWarningCreatedBy;
    updated_by?: { id: number; name: BilingualName };
    created_at: AppDate;
    updated_at: AppDate;
}

export interface StudentWarningsListResponse {
    data: StudentWarningResponse[];
    meta: {
        current_page: number;
        per_page: number;
        total: number;
        last_page: number;
    };
}

export interface StudentWarningsListParams {
    page?: number;
    per_page?: number;
}
