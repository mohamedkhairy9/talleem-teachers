import React from 'react';
import { getDateAndTimeLines } from '@/utils/helpers/dateFormatter';
import type { AppDate, DateFormatPreference } from '@/globals/types';
import { useDateFormatStore } from '@/stores/dateFormat.store';

export interface DateCellProps {
    value: AppDate | string | Date | null | undefined;
    format?: DateFormatPreference;
    className?: string;
    timeClassName?: string;
}

const DateCell: React.FC<DateCellProps> = ({
    value,
    format,
    className = '',
    timeClassName = 'text-gray-500'
}) => {
    const dateFormat = useDateFormatStore((s) => s.dateFormat);
    const effectiveFormat = format ?? dateFormat;
    const { dateLine, timeLine } = getDateAndTimeLines(value, effectiveFormat);

    return (
        <div className={`flex flex-col gap-0.5 whitespace-normal ${className}`.trim()}>
            <span>{dateLine}</span>
            {timeLine !== '-' && <span className={timeClassName}>{timeLine}</span>}
        </div>
    );
};

export default DateCell;
