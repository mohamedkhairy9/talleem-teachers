import React from 'react';
import { useTranslation } from 'react-i18next';
import { ImageWithViewer } from '@/globals/components';
import { UserIcon, DownloadIcon, ShareIcon } from '@/globals/icons';
import type { CertificateItem } from '../types';
import { getDisplayDate } from '@/utils';
import { useDateFormatStore } from '@/stores';

interface CertificateCardProps {
    certificate: CertificateItem;
    getLocalizedText: (obj: { ar?: string; en?: string } | string | null | undefined) => string;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({
    certificate,
    getLocalizedText
}) => {
    const { t } = useTranslation();
    useDateFormatStore((s) => s.dateFormat);

    const title = getLocalizedText(certificate.certificate_name);
    const issuedDateDisplay = getDisplayDate(certificate.issued_date);

    const handleDownload = () => {
        if (!certificate.image_url) return;
        const link = document.createElement('a');
        link.href = certificate.image_url;
        link.download = `${title || 'certificate'}.jpg`;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.click();
    };

    const handleShare = async () => {
        if (!certificate.image_url) return;
        if (navigator.share) {
            try {
                const response = await fetch(certificate.image_url);
                const blob = await response.blob();
                const file = new File([blob], `${title || 'certificate'}.jpg`, {
                    type: blob.type
                });
                await navigator.share({
                    title,
                    files: [file]
                });
            } catch (err) {
                window.open(certificate.image_url, '_blank');
            }
        } else {
            window.open(certificate.image_url, '_blank');
        }
    };

    return (
        <div className="rounded-lg border border-gray-200 bg-white shadow-sm overflow-hidden">
            {/* Certificate image with viewer */}
            <div className="relative border-b border-gray-100">
                <div className="border-t-4 border-primary-600">
                    <ImageWithViewer
                        src={certificate.image_url}
                        alt={title}
                        imgClassName="w-full h-auto object-contain max-h-[320px] bg-gray-50"
                        className="block w-full"
                    />
                </div>
            </div>

            {/* Issued by + actions */}
            <div className="p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm text-gray-700 min-w-0">
                    <UserIcon
                        width={18}
                        height={18}
                        className="flex-shrink-0 text-gray-500"
                    />
                    <span className="truncate">
                        {t('certificate.issuedBy', 'Issued by')}: {certificate.issued_from || '-'}
                    </span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                        type="button"
                        onClick={handleDownload}
                        className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                    >
                        <DownloadIcon width={18} height={18} />
                        {t('certificate.download', 'Download Certificate')}
                    </button>
                    <button
                        type="button"
                        onClick={handleShare}
                        className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500"
                        aria-label={t('certificate.share', 'Share')}
                    >
                        <ShareIcon width={20} height={20} />
                    </button>
                </div>
            </div>

            {issuedDateDisplay && (
                <div className="px-4 pb-3 text-xs text-gray-500">
                    {t('certificate.issuedDate', 'Issued date')}: {issuedDateDisplay}
                </div>
            )}
        </div>
    );
};
