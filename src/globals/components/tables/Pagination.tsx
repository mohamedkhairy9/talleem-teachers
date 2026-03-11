import React from 'react';
import Button from '../ui/Button';
import { PaginationProps } from '@/globals/types';
import { useTranslation } from 'react-i18next';
import { DEFAULT_TABLE_PAGE_SIZE } from '@/config';

const Pagination: React.FC<PaginationProps> = ({
    currentPage = 1,
    totalPages = 1,
    perPage = DEFAULT_TABLE_PAGE_SIZE,
    total = 0,
    onPageChange,
    className = ''
}) => {
    const { t } = useTranslation();
    const start = (currentPage - 1) * perPage + 1;
    const end = Math.min(currentPage * perPage, total);

    return (
        <div className={`flex flex-wrap items-center justify-between gap-3 ${className}`}>
            <div className="text-sm text-gray-700">
                {t('common.paginationRange', 'Showing {{start}} to {{end}} of {{total}} results', {
                    start,
                    end,
                    total
                })}
            </div>
            <div className="flex items-center gap-2">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                >
                    {t('common.previous', 'Previous')}
                </Button>
                <span className="text-sm text-gray-700">
                    {t('common.paginationPage', 'Page {{current}} of {{total}}', {
                        current: currentPage,
                        total: totalPages
                    })}
                </span>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                >
                    {t('common.next', 'Next')}
                </Button>
            </div>
        </div>
    );
};

export default Pagination;
