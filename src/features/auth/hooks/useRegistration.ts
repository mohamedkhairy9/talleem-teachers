import { useQuery, useMutation } from '@tanstack/react-query';
import { registrationService } from '../services/registration.service';
import { STUDENT_JOIN_REQUEST_FORM_ID } from '../types/registration.types';

/** Fetch join request form (student: fixed id 3) */
export const useJoinRequestForm = () => {
    return useQuery({
        queryKey: ['joinRequestForm', STUDENT_JOIN_REQUEST_FORM_ID],
        queryFn: () => registrationService.getJoinRequestForm()
    });
};

/** Submit join request */
export const useSubmitJoinRequest = () => {
    return useMutation({
        mutationFn: (data: FormData) => registrationService.submitJoinRequest(data)
    });
};

/** Check join request status */
export const useCheckJoinRequestStatus = () => {
    return useMutation({
        mutationFn: (data: { email?: string; national_id?: string }) =>
            registrationService.checkJoinRequestStatus(data)
    });
};

/** Submit a join request step (e.g. upload) */
export const useSubmitJoinRequestStep = () => {
    return useMutation({
        mutationFn: ({ joinRequestId, formData }: { joinRequestId: number; formData: FormData }) =>
            registrationService.submitJoinRequestStep(joinRequestId, formData)
    });
};
