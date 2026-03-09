import * as yup from 'yup';
import { JoinRequestFormField } from '../types/registration.types';

/** Only fields with required: true in the API response are mandatory; all others are optional. */
export const buildDynamicSchema = (fields: JoinRequestFormField[]): yup.AnyObjectSchema => {
    const schemaObject: Record<string, yup.AnySchema> = {};

    const buildFieldSchema = (field: JoinRequestFormField): yup.AnySchema => {
        let fieldSchema: yup.AnySchema;
        const isRequired = field.required === true;

        switch (field.type) {
            case 'text':
            case 'email':
                fieldSchema = yup.string();
                if (field.type === 'email') fieldSchema = (fieldSchema as yup.StringSchema).email('Invalid email address');
                break;
            case 'number':
                fieldSchema = yup
                    .number()
                    .typeError('Must be a number')
                    .transform((v) => (v === '' || v === undefined ? undefined : v));
                if (!isRequired) fieldSchema = (fieldSchema as yup.NumberSchema).nullable();
                break;
            case 'date':
                fieldSchema = yup.string();
                break;
            case 'boolean':
                fieldSchema = yup.boolean();
                if (!isRequired) fieldSchema = (fieldSchema as yup.BooleanSchema).nullable();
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
                if (!isRequired) fieldSchema = (fieldSchema as yup.AnySchema).nullable();
                break;
            case 'multiselect':
                fieldSchema = yup.array().of(yup.mixed());
                if (!isRequired) fieldSchema = (fieldSchema as yup.AnySchema).nullable();
                break;
            case 'file':
                fieldSchema = yup.mixed();
                if (isRequired) {
                    fieldSchema = (fieldSchema as yup.MixedSchema).test(
                        'required',
                        `${field.label} is required`,
                        (val) => val != null && (field.multiple ? Array.isArray(val) && val.length > 0 : true)
                    );
                } else {
                    fieldSchema = (fieldSchema as yup.MixedSchema).nullable();
                }
                break;
            case 'group':
                const groupSchema: Record<string, yup.AnySchema> = {};
                if (field.fields) {
                    field.fields.forEach((sub) => {
                        groupSchema[sub.key] = buildFieldSchema(sub);
                        if (sub.required) groupSchema[sub.key] = (groupSchema[sub.key] as yup.AnySchema).required(`${sub.label} is required`);
                    });
                }
                fieldSchema = yup.object(groupSchema);
                break;
            default:
                fieldSchema = yup.mixed();
                if (!isRequired) fieldSchema = (fieldSchema as yup.AnySchema).nullable();
        }

        if (isRequired && field.type !== 'file') {
            fieldSchema = (fieldSchema as yup.AnySchema).required(`${field.label} is required`);
        }
        return fieldSchema;
    };

    fields.forEach((field) => {
        schemaObject[field.key] = buildFieldSchema(field);
    });

    return yup.object(schemaObject);
};
