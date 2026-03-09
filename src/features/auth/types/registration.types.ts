/**
 * Registration / Join Request Types (student: fixed form id 3)
 */

export const STUDENT_JOIN_REQUEST_FORM_ID = 3;

export interface JoinRequestFormField {
    key: string;
    label: string;
    type: 'text' | 'email' | 'select' | 'date' | 'boolean' | 'textarea' | 'file' | 'object' | 'group' | 'number' | 'multiselect';
    required: boolean;
    options?: string[] | Record<string, string>;
    notes?: string;
    note?: string;
    multiple?: boolean;
    disabled?: boolean;
    accept?: string;
    fields?: JoinRequestFormField[];
    depends_on?: { field: string; value?: unknown };
    visible_when?: { [key: string]: string[] };
}

export interface JoinRequestFormData {
    fields: JoinRequestFormField[];
}

export interface JoinRequestFormResponse {
    id: number;
    name: string;
    description: string | null;
    data: JoinRequestFormData;
    status: number;
    created_at: string;
}
