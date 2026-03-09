import { Controller, Control, FieldValues, Path } from 'react-hook-form';
import ReactSelectComponent from '../ui/ReactSelect';
import { FormSelectProps } from '@/globals/types';

const FormSelect = <T extends FieldValues = FieldValues>({
    name,
    control,
    label,
    required = false,
    options = [],
    error,
    placeholder,
    isMulti,
    isDisabled,
    ...props
}: FormSelectProps<T>) => (
    <Controller
        name={name as Path<T>}
        control={control as Control<T>}
        render={({ field, fieldState }) => (
            <div>
                {label && (
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        {label}
                        {required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                )}
                <ReactSelectComponent
                    value={field.value}
                    onChange={field.onChange}
                    onBlur={field.onBlur}
                    name={field.name}
                    options={options}
                    placeholder={placeholder}
                    isMulti={isMulti}
                    isDisabled={isDisabled}
                    error={fieldState.error?.message || error}
                    {...props}
                />
            </div>
        )}
    />
);

export default FormSelect;
