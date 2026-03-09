import { JoinRequestFormField } from '../types/registration.types';

export const buildDefaultValues = (fields: JoinRequestFormField[]): Record<string, unknown> => {
    const defaultValues: Record<string, unknown> = {};

    const buildFieldDefaults = (field: JoinRequestFormField): unknown => {
        switch (field.type) {
            case 'object':
                return { ar: '', en: '' };
            case 'boolean':
                return false;
            case 'select':
                return null;
            case 'multiselect':
                return [];
            case 'file':
                return field.multiple ? [] : null;
            case 'group':
                const groupDefaults: Record<string, unknown> = {};
                if (field.fields) {
                    field.fields.forEach((sub) => {
                        groupDefaults[sub.key] = buildFieldDefaults(sub);
                    });
                }
                return groupDefaults;
            default:
                return '';
        }
    };

    fields.forEach((field) => {
        defaultValues[field.key] = buildFieldDefaults(field);
    });

    return defaultValues;
};
