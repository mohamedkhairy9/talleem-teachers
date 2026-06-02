import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { useFormWithValidation } from '@/utils';
import { useCheckJoinRequestStatus } from '../hooks/useRegistration';
import * as yup from 'yup';
import { FormInput } from '@/globals/components';
import { Button } from '@/globals/components';
import { toast } from 'react-toastify';
import JoinRequestStatusDisplay from './JoinRequestStatusDisplay';
import { ROUTE_PATHS } from '@/config';
const statusCheckSchema = yup.object({
    request_number: yup
        .string()
        .required('Request number is required')
        .matches(/^\d+$/, 'Request number must contain only digits')
});
const JoinRequestStatusForm = ({ onBack }) => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { lang } = useParams();
    const currentLang = lang || 'ar';
    const statusMutation = useCheckJoinRequestStatus();
    const [statusData, setStatusData] = useState(null);
    const [lastCheckInput, setLastCheckInput] = useState('');
    const { control, handleSubmit, formState: { errors }, reset } = useFormWithValidation({
        schema: statusCheckSchema,
        defaultValues: { request_number: '' }
    });
    const refetchStatus = () => {
        if (!lastCheckInput.trim())
            return;
        statusMutation.mutate({ request_number: lastCheckInput.trim() }, {
            onSuccess: (response) => {
                const res = response;
                setStatusData((res?.data ?? res));
            }
        });
    };
    const onSubmit = async (data) => {
        const requestNumber = data.request_number.trim();
        setLastCheckInput(requestNumber);
        statusMutation.mutate({ request_number: requestNumber }, {
            onSuccess: (response) => {
                const res = response;
                setStatusData((res?.data ?? res));
                toast.success(t('auth.status_check_success', 'Status retrieved successfully'));
            },
            onError: (error) => {
                const errorMessage = error?.message || t('auth.status_check_error', 'Error checking status. Please try again.');
                toast.error(errorMessage);
                setStatusData(null);
            }
        });
    };
    const handleCheckAgain = () => {
        setStatusData(null);
        reset();
    };
    if (statusData) {
        return (<div className="space-y-6">
                <JoinRequestStatusDisplay data={statusData} onStepSubmitted={refetchStatus}/>
                <div className="flex flex-col gap-3 pt-4 border-t border-gray-200">
                    <div className="flex gap-4 justify-end">
                        <Button type="button" variant="secondary" onClick={onBack}>
                            {t('common.back', 'Back')}
                        </Button>
                        <Button type="button" variant="primary" onClick={handleCheckAgain}>
                            {t('auth.check_again', 'Check Another Request')}
                        </Button>
                    </div>
                    <div className="text-center">
                        <button type="button" onClick={() => navigate(`/${currentLang}/${ROUTE_PATHS.LOGIN}`)} className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                            {t('auth.back_to_login', 'Back to login')}
                        </button>
                    </div>
                </div>
            </div>);
    }
    return (<div className="space-y-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                    <p className="text-sm text-gray-600 mb-4">
                        {t('auth.status_check_description', 'Enter your request number to check the status of your join request.')}
                    </p>
                    <FormInput name="request_number" control={control} label={t('auth.request_number', 'Request number')} type="text" inputMode="numeric" autoComplete="off" required error={errors.request_number?.message} placeholder={t('auth.request_number_placeholder', 'Enter request number')}/>
                </div>

                {statusMutation.error && (<div className="text-red-600 text-sm">
                        {statusMutation.error?.message ??
                t('auth.status_check_error', 'Error checking status. Please try again.')}
                    </div>)}

                <div className="flex flex-col gap-3 pt-4">
                    <div className="flex gap-4 justify-end">
                        <Button type="button" variant="secondary" onClick={onBack} disabled={statusMutation.isPending}>
                            {t('common.back', 'Back')}
                        </Button>
                        <Button type="submit" variant="primary" loading={statusMutation.isPending} disabled={statusMutation.isPending}>
                            {statusMutation.isPending ? t('common.loading', 'Loading...') : t('auth.check_status', 'Check Status')}
                        </Button>
                    </div>
                    <div className="text-center">
                        <button type="button" onClick={() => navigate(`/${currentLang}/${ROUTE_PATHS.LOGIN}`)} className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                            {t('auth.back_to_login', 'Back to login')}
                        </button>
                    </div>
                </div>
            </form>
        </div>);
};
export default JoinRequestStatusForm;
