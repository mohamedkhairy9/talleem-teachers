import React from 'react';
import { getDateAndTimeLines } from '@/utils/helpers/dateFormatter';
import { useDateFormatStore } from '@/stores/dateFormat.store';
const DateCell = ({ value, format, className = '', timeClassName = 'text-gray-500' }) => {
    const dateFormat = useDateFormatStore((s) => s.dateFormat);
    const effectiveFormat = format ?? dateFormat;
    const { dateLine, timeLine } = getDateAndTimeLines(value, effectiveFormat);
    return (<div className={`flex flex-col gap-0.5 whitespace-normal ${className}`.trim()}>
            <span>{dateLine}</span>
            {timeLine !== '-' && <span className={timeClassName}>{timeLine}</span>}
        </div>);
};
export default DateCell;
