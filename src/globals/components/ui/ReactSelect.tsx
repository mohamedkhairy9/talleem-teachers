import React from 'react';
import ReactSelect from 'react-select';
import { useTranslation } from 'react-i18next';
import { SelectOption } from '@/globals/types';

export interface ReactSelectProps {
    value?: string | number | null;
    onChange?: (value: string | number | null) => void;
    onBlur?: () => void;
    name?: string;
    options: SelectOption[];
    placeholder?: string;
    isMulti?: boolean;
    isDisabled?: boolean;
    error?: string;
    className?: string;
}

const ReactSelectComponent: React.FC<ReactSelectProps> = ({
    value,
    onChange,
    onBlur,
    name,
    options = [],
    placeholder,
    isMulti = false,
    isDisabled = false,
    error
}) => {
    const { t } = useTranslation();

    const customStyles = React.useMemo(() => ({
        control: (base: Record<string, unknown>, state: { isFocused: boolean }) => ({
            ...base,
            borderColor: error ? '#ef4444' : state.isFocused ? '#004247' : '#d1d5db',
            boxShadow: state.isFocused ? (error ? '0 0 0 1px #ef4444' : '0 0 0 1px #004247') : 'none',
            minHeight: '48px',
            backgroundColor: isDisabled ? '#f3f4f6' : 'white'
        }),
        menu: (base: Record<string, unknown>) => ({ ...base, zIndex: 9999 }),
        option: (base: Record<string, unknown>, state: { isSelected: boolean; isFocused: boolean }) => ({
            ...base,
            backgroundColor: state.isSelected ? '#004247' : state.isFocused ? '#f0f9fa' : 'white',
            color: state.isSelected ? 'white' : '#374151',
            cursor: 'pointer'
        })
    }), [error, isDisabled]);

    const reactSelectOptions = options.map(opt => ({ value: opt.value, label: opt.label }));

    let selectedOption: { value: string | number; label: string } | { value: string | number; label: string }[] | null = null;
    if (isMulti) {
        selectedOption = Array.isArray(value) && value.length > 0
            ? reactSelectOptions.filter(opt => value.includes(opt.value))
            : [];
    } else {
        selectedOption = value !== null && value !== undefined
            ? reactSelectOptions.find(opt => opt.value === value) || null
            : null;
    }

    const handleChange = (newValue: unknown) => {
        if (!onChange) return;
        if (isMulti) {
            const arr = Array.isArray(newValue) ? newValue : [];
            onChange(arr.map((v: { value: string | number }) => v.value) as unknown as string | number | null);
        } else {
            const single = newValue as { value: string | number } | null;
            onChange(single ? single.value : null);
        }
    };

    return (
        <div>
            <ReactSelect
                value={selectedOption}
                options={reactSelectOptions}
                onChange={handleChange}
                onBlur={onBlur}
                name={name}
                isMulti={isMulti}
                isDisabled={isDisabled}
                isSearchable={false}
                placeholder={placeholder || t('common.select', 'Select an option')}
                styles={customStyles}
                classNamePrefix="react-select"
                noOptionsMessage={() => t('common.noOptions', 'No options found')}
            />
            {error && <p className="mt-1 h-4 text-xs text-red-600">{error}</p>}
        </div>
    );
};

export default ReactSelectComponent;
