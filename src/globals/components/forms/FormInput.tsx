import { Controller, Control, FieldValues, Path } from 'react-hook-form';
import Input from '../ui/Input';
import { FormInputProps } from '@/globals/types';

const FormInput = <T extends FieldValues = FieldValues>({
    name,
    control,
    label,
    required = false,
    error,
    type,
    ...props
}: FormInputProps<T>) => (
    <Controller
        name={name as Path<T>}
        control={control as Control<T>}
        render={({ field, fieldState }) => (
            <Input
                {...field}
                label={label}
                required={required}
                error={fieldState.error?.message ?? error}
                type={type}
                {...props}
            />
        )}
    />
);

export default FormInput;
