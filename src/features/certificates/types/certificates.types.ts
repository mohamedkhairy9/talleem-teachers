import type { AppDate } from '@/globals/types';

export interface BilingualText {
    ar?: string;
    en?: string;
}

export interface CertificateItem {
    id: number;
    certificate_name: BilingualText;
    issued_from: string;
    issued_date: AppDate;
    is_active: boolean;
    image_url: string;
    created_at: AppDate;
    updated_at: AppDate;
}

export interface MyCertificatesData {
    id: number;
    name: BilingualText;
    phone?: string;
    identity?: BilingualText;
    main_program?: {
        id: number;
        name: BilingualText;
        code?: number;
        status?: boolean;
        created_at?: AppDate;
        updated_at?: AppDate;
    };
    branch?: BilingualText;
    certificates: CertificateItem[];
}

export interface MyCertificatesResponse {
    data: MyCertificatesData;
}
