import { useQuery } from '@tanstack/react-query';
import { certificatesService } from '../services';

export const MY_CERTIFICATES_QUERY_KEY = ['student', 'my-certificates'];

export function useMyCertificates() {
    const query = useQuery({
        queryKey: MY_CERTIFICATES_QUERY_KEY,
        queryFn: () => certificatesService.getMyCertificates()
    });

    const data = query.data?.data;
    const certificates = data?.certificates ?? [];

    return {
        ...query,
        data,
        certificates
    };
}
