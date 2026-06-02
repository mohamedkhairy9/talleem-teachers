import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
export const useFormWithValidation = ({ schema, defaultValues }) => {
    return useForm({
        resolver: schema ? yupResolver(schema) : undefined,
        defaultValues,
        mode: 'onChange'
    });
};
