import * as yup from 'yup';
import { JoinRequestFormField } from '../types/registration.types';

export const buildDynamicSchema = (fields: JoinRequestFormField[]): yup.AnyObjectSchema => {
    const schemaObject: Record<string, yup.AnySchema> = {};

    const buildFieldSchema = (field: JoinRequestFormField): yup.AnySchema => {
        let fieldSchema: yup.AnySchema;

        switch (field.type) {
            case 'text':
            case 'email':
                fieldSchema = yup.string();
                if (field.type === 'email') fieldSchema = (fieldSchema as yup.StringSchema).email('Invalid email address');
                break;
            case 'number':
                fieldSchema = yup.number().typeError('Must be a number');
                break;
            case 'date':
                fieldSchema = yup.string();
                break;
            case 'boolean':
                fieldSchema = yup.boolean();
                break;
            case 'textarea':
                fieldSchema = yup.string();
                break;
            case 'object':
                fieldSchema = yup.object({ ar: yup.string(), en: yup.string() });
                break;
            case 'select':
                if (field.options) {
                    const opts = Array.isArray(field.options) ? field.options : Object.values(field.options);
                    fieldSchema = opts.length > 0 ? yup.string().oneOf(opts) : yup.mixed();
                } else {
                    fieldSchema = yup.mixed();
                }
                break;
            case 'multiselect':
                fieldSchema = yup.array().of(yup.mixed());
                break;
            case 'file':
                fieldSchema = yup.mixed();
                break;
            case 'group':
                const groupSchema: Record<string, yup.AnySchema> = {};
                if (field.fields) {
                    field.fields.forEach((sub) => {
                        groupSchema[sub.key] = buildFieldSchema(sub);
                        if (sub.required) groupSchema[sub.key] = (groupSchema[sub.key] as yup.AnySchema).required();
                    });
                }
                fieldSchema = yup.object(groupSchema);
                break;
            default:
                fieldSchema = yup.mixed();
        }

        if (field.required && field.type !== 'file') {
            fieldSchema = (fieldSchema as yup.AnySchema).required(`${field.label} is required`);
        }
        return fieldSchema;
    };

    fields.forEach((field) => {
        schemaObject[field.key] = buildFieldSchema(field);
    });

    return yup.object(schemaObject);
};
