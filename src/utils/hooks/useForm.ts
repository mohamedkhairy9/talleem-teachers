import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, UseFormReturn, FieldValues, DefaultValues } from 'react-hook-form';
import * as yup from 'yup';

export const useFormWithValidation = <T extends FieldValues = FieldValues>({
    schema,
    defaultValues
}: {
    schema?: yup.ObjectSchema<yup.AnyObject>;
    defaultValues?: DefaultValues<T>;
}): UseFormReturn<T> => {
    return useForm<T>({
        resolver: schema ? (yupResolver(schema) as never) : undefined,
        defaultValues,
        mode: 'onChange'
    }) as UseFormReturn<T>;
};
