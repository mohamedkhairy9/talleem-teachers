import React from 'react';
import { useFormWithValidation } from '@/utils';
import { useJoinRequestForm, useSubmitJoinRequest } from '../hooks/useRegistration';
import { buildDynamicSchema } from '../utils/buildDynamicSchema';
import { buildDefaultValues } from '../utils/buildDefaultValues';
import DynamicFormRenderer from './DynamicFormRenderer';
import { Button } from '@/globals/components';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { ROUTE_PATHS } from '@/config';
import { STUDENT_JOIN_REQUEST_FORM_ID } from '../types/registration.types';

interface JoinRequestFormProps {
    onBack: () => void;
}

/**
 * Join Request Form (student: fixed form id 3)
 * Renders dynamic form from /join-request-forms/3 and submits to /join-requests
 */
const JoinRequestForm: React.FC<JoinRequestFormProps> = ({ onBack }) => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { lang } = useParams<{ lang: string }>();
    const currentLang = lang || 'ar';
    const { data: formData, isLoading: isLoadingForm, error: formError } = useJoinRequestForm();
    const submitMutation = useSubmitJoinRequest();

    const schema = React.useMemo(() => {
        if (!formData?.data?.fields) return undefined;
        return buildDynamicSchema(formData.data.fields);
    }, [formData]);

    const defaultValues = React.useMemo(() => {
        if (!formData?.data?.fields) return {};
        return buildDefaultValues(formData.data.fields);
    }, [formData]);

    const {
        control,
        handleSubmit,
        formState: { errors },
        setValue
    } = useFormWithValidation({
        schema,
        defaultValues
    });

    const onSubmit = async (data: Record<string, unknown>) => {
        if (!formData) return;

        const formDataToSend = new FormData();
        formDataToSend.append('join_request_form_id', String(STUDENT_JOIN_REQUEST_FORM_ID));
        formDataToSend.append('request_type_id', formData.id.toString());

        const processField = (value: unknown, fieldKey: string) => {
            if (value === null || value === undefined || value === '') return;
            if (value instanceof File) {
                formDataToSend.append(`submitted_data[${fieldKey}]`, value);
                return;
            }
            if (value instanceof FileList) {
                Array.from(value).forEach((file) => formDataToSend.append(`submitted_data[${fieldKey}][]`, file));
                return;
            }
            if (Array.isArray(value)) {
                value.forEach((item) => {
                    if (item instanceof File) formDataToSend.append(`submitted_data[${fieldKey}][]`, item);
                    else if (item != null && item !== '') formDataToSend.append(`submitted_data[${fieldKey}][]`, String(item));
                });
                return;
            }
            if (typeof value === 'object' && !(value instanceof Date)) {
                Object.entries(value as Record<string, unknown>).forEach(([subKey, subValue]) => {
                    if (subValue != null && subValue !== '') formDataToSend.append(`submitted_data[${fieldKey}][${subKey}]`, String(subValue));
                });
                return;
            }
            if (value instanceof Date) {
                formDataToSend.append(`submitted_data[${fieldKey}]`, value.toISOString().split('T')[0]);
                return;
            }
            formDataToSend.append(`submitted_data[${fieldKey}]`, String(value));
        };

        Object.keys(data).forEach((key) => processField(data[key], key));

        submitMutation.mutate(formDataToSend, {
            onSuccess: () => {
                navigate(`/${currentLang}/${ROUTE_PATHS.LOGIN}`);
            }
        });
    };

    if (isLoadingForm) {
        return (
            <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600" />
                <p className="mt-4 text-gray-600">{t('common.loading_form', 'Loading form...')}</p>
            </div>
        );
    }

    if (formError || !formData?.data?.fields) {
        return (
            <div className="text-center py-8">
                <p className="text-red-600 mb-4">
                    {t('auth.form_load_error', 'Error loading registration form. Please try again.')}
                </p>
                <Button variant="primary" onClick={onBack}>
                    {t('common.back', 'Back')}
                </Button>
            </div>
        );
    }

    return (
        <div className="relative min-h-[calc(100vh-200px)] pb-24">
            <form id="join-request-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {Object.keys(errors).length > 0 && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                        <p className="text-red-800 font-medium mb-2">
                            {t('auth.validation_errors', 'Please fix the following errors:')}
                        </p>
                        <ul className="list-disc list-inside text-sm text-red-700 space-y-1">
                            {Object.entries(errors).map(([key, error]: [string, unknown]) => {
                                const err = error as { message?: string };
                                if (err?.message) return <li key={key}>{key}: {err.message}</li>;
                                return <li key={key}>{key}: {JSON.stringify(error)}</li>;
                            })}
                        </ul>
                    </div>
                )}

                <DynamicFormRenderer fields={formData.data.fields} control={control} errors={errors} setValue={setValue} />

                {submitMutation.error && (
                    <div className="text-red-600 text-sm mt-4">
                        {(submitMutation.error as { message?: string })?.message ||
                            t('auth.registration_error', 'Error submitting registration. Please try again.')}
                    </div>
                )}
            </form>

            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-4 z-10 shadow-lg">
                <div className="max-w-7xl mx-auto flex flex-col gap-3">
                    <div className="flex gap-4 justify-end">
                        <Button type="button" variant="secondary" onClick={onBack} disabled={submitMutation.isPending}>
                            {t('common.back', 'Back')}
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            loading={submitMutation.isPending}
                            disabled={submitMutation.isPending}
                            form="join-request-form"
                        >
                            {submitMutation.isPending ? t('common.loading', 'Loading...') : t('auth.submit_registration', 'Submit Registration')}
                        </Button>
                    </div>
                    <div className="text-center">
                        <button
                            type="button"
                            onClick={() => navigate(`/${currentLang}/${ROUTE_PATHS.LOGIN}`)}
                            className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                        >
                            {t('auth.back_to_login', 'Back to login')}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JoinRequestForm;
