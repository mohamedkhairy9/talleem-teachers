import React, { useMemo, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Table, Pagination } from '@/globals/components';
import { WarningsListMobile } from './WarningsListMobile';
import { useStudentWarnings } from '../hooks';
import { createWarningsListColumns } from '../config';
import { useDateFormatStore } from '@/stores';
import { useGetLocalizedText } from '@/utils';
import { DEFAULT_TABLE_PAGE_SIZE } from '@/config';

const WarningsList: React.FC = () => {
    const { t } = useTranslation();
    const getLocalizedText = useGetLocalizedText();
    useDateFormatStore((s) => s.dateFormat);

    const [page, setPage] = useState(1);
    const params = useMemo(
        () => ({ page, per_page: DEFAULT_TABLE_PAGE_SIZE }),
        [page]
    );

    const { list, meta, isLoading, error } = useStudentWarnings(params);

    const total = meta?.total ?? 0;
    const totalPages = meta?.last_page ?? 1;
    const currentPage = meta?.current_page ?? page;

    const columns = useMemo(
        () => createWarningsListColumns({ t, getLocalizedText }),
        [t, getLocalizedText]
    );

    useEffect(() => {
        if (meta?.current_page != null && meta.current_page !== page) {
            setPage(meta.current_page);
        }
    }, [meta?.current_page, page]);

    if (error) {
        return (
            <div className="py-12 text-center text-red-600">
                {t('warning.loadError', 'Error loading warnings. Please try again.')}
            </div>
        );
    }

    return (
        <div className="flex flex-1 flex-col min-h-0 overflow-hidden">
            {/* Mobile: cards */}
            <div className="flex flex-1 flex-col overflow-hidden md:hidden min-h-[280px] bg-white rounded-lg">
                <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden">
                    <WarningsListMobile
                        list={list}
                        isLoading={isLoading}
                        hasError={!!error}
                        errorMessage={
                            error ? t('warning.loadError', 'Error loading warnings.') : undefined
                        }
                        emptyMessage={t('warning.noWarnings', 'No warnings found')}
                        getLocalizedText={getLocalizedText}
                    />
                </div>
                {totalPages > 1 && (
                    <div className="flex-shrink-0 border-t border-gray-200 px-4 pt-3">
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            perPage={meta?.per_page ?? DEFAULT_TABLE_PAGE_SIZE}
                            total={total}
                            onPageChange={setPage}
                        />
                    </div>
                )}
            </div>

            {/* Desktop: table */}
            <div className="hidden md:flex flex-col flex-1 min-h-0 overflow-hidden">
                <div className="flex-1 min-h-0 overflow-hidden">
                    <Table
                        data={list}
                        columns={columns}
                        loading={isLoading}
                        emptyMessage={t('warning.noWarnings', 'No warnings found')}
                        scrollable
                    />
                </div>
                {totalPages > 1 && (
                    <div className="flex-shrink-0 border-t border-gray-200 px-4 pt-3">
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            perPage={meta?.per_page ?? DEFAULT_TABLE_PAGE_SIZE}
                            total={total}
                            onPageChange={setPage}
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

export default WarningsList;
