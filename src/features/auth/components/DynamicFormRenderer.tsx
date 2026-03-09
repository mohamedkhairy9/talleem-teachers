import React, { useCallback, useEffect, useRef } from 'react';
import { Control, FieldValues, useWatch, UseFormSetValue } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { JoinRequestFormField } from '../types/registration.types';
import {
    FormInput,
    FormSelect,
    FormAsyncPaginate,
    FormTextarea,
    FormFile,
    FormCheckbox
} from '@/globals/components';
import type { AsyncPaginateOption } from '@/globals/components/forms/FormAsyncPaginate';
import { registrationService } from '../services/registration.service';
import { extractLabel } from '../utils/extractLabel';

const PER_PAGE = 20;

function itemToOption(item: { id?: number | string; value?: number | string; name?: string | { ar?: string; en?: string } | string; label?: string }, currentLang: string): AsyncPaginateOption {
    const value = item.id ?? item.value ?? '';
    let label = '';
    if (typeof item.name === 'object' && item.name !== null) {
        const n = item.name as { ar?: string; en?: string };
        label = currentLang === 'ar' && n.ar ? n.ar : (n.en || '');
    } else if (item.name) {
        label = String(item.name);
    } else if (item.label) {
        label = String(item.label);
    } else {
        label = String(value);
    }
    return { value, label };
}

function transformPaginatedResponse(data: unknown[] | undefined, currentLang: string): AsyncPaginateOption[] {
    if (!data) return [];
    return data.map((item) => itemToOption(item as Parameters<typeof itemToOption>[0], currentLang));
}

function getFormValueByKey(formValues: Record<string, unknown> | undefined, key: string, prefix?: string): unknown {
    if (!formValues) return undefined;
    if (prefix) {
        const nested = formValues[prefix];
        if (nested && typeof nested === 'object' && key in (nested as object)) return (nested as Record<string, unknown>)[key];
    }
    return formValues[key];
}

function collectDependsOnFields(
    fields: JoinRequestFormField[],
    prefix = ''
): Array<{ fieldPath: string; depFieldKey: string; prefix: string }> {
    const result: Array<{ fieldPath: string; depFieldKey: string; prefix: string }> = [];
    for (const field of fields) {
        const fieldPath = prefix ? `${prefix}.${field.key}` : field.key;
        if (field.depends_on) result.push({ fieldPath, depFieldKey: field.depends_on.field, prefix });
        if (field.type === 'group' && field.fields?.length) {
            result.push(...collectDependsOnFields(field.fields, fieldPath));
        }
    }
    return result;
}

interface DynamicFormRendererProps<T extends FieldValues = FieldValues> {
    fields: JoinRequestFormField[];
    control: Control<T>;
    errors: Record<string, unknown>;
    setValue?: UseFormSetValue<T>;
}

const DynamicFormRenderer = <T extends FieldValues = FieldValues>({
    fields,
    control,
    errors,
    setValue
}: DynamicFormRendererProps<T>) => {
    const { t, i18n } = useTranslation();
    const currentLang = i18n.language || 'ar';
    const setValueFn = (setValue as (name: string, value: unknown, opts?: { shouldValidate?: boolean }) => void) || (() => {});
    const formValues = useWatch({ control });
    const cityId = formValues?.city_id;
    const branchId = formValues?.branch_id;
    const mainProgramId = formValues?.main_program_id;
    const prevDepValuesRef = useRef<Record<string, unknown>>({});
    const dependsOnList = React.useMemo(() => collectDependsOnFields(fields), [fields]);

    useEffect(() => {
        if (typeof setValueFn !== 'function') return;
        for (const { fieldPath, depFieldKey, prefix } of dependsOnList) {
            const depValue = getFormValueByKey(formValues as Record<string, unknown>, depFieldKey, prefix || undefined);
            const prev = prevDepValuesRef.current[fieldPath];
            if (prev !== undefined && prev !== depValue) {
                setValueFn(fieldPath, null, { shouldValidate: true });
            }
            prevDepValuesRef.current[fieldPath] = depValue;
        }
        const prevBranch = prevDepValuesRef.current['_branch_id'];
        const prevMainProgram = prevDepValuesRef.current['_main_program_id'];
        if (prevBranch !== undefined && (prevBranch !== branchId || prevMainProgram !== mainProgramId)) {
            setValueFn('entity_id', null, { shouldValidate: true });
        }
        if (prevMainProgram !== undefined && prevMainProgram !== mainProgramId) {
            setValueFn('activity_ids', [], { shouldValidate: true });
        }
        prevDepValuesRef.current['_branch_id'] = branchId;
        prevDepValuesRef.current['_main_program_id'] = mainProgramId;
    }, [formValues, setValueFn, dependsOnList, branchId, mainProgramId]);

    const loadBranches = useCallback(
        async (search: string, _loaded: unknown, additional?: { page?: number }) => {
            const page = additional?.page ?? 1;
            const res = await registrationService.getBranches({ page, per_page: PER_PAGE, search: search || undefined });
            const options = transformPaginatedResponse(res.data, currentLang);
            const meta = res.meta;
            const hasMore = !!(meta?.current_page != null && meta?.last_page != null && meta.current_page < meta.last_page);
            return { options, hasMore, additional: { page: page + 1 } };
        },
        [currentLang]
    );
    const loadMainPrograms = useCallback(
        async (search: string, _loaded: unknown, additional?: { page?: number }) => {
            const page = additional?.page ?? 1;
            const res = await registrationService.getMainPrograms({ page, per_page: PER_PAGE, search: search || undefined });
            const options = transformPaginatedResponse(res.data, currentLang);
            const meta = res.meta;
            const hasMore = !!(meta?.current_page != null && meta?.last_page != null && meta.current_page < meta.last_page);
            return { options, hasMore, additional: { page: page + 1 } };
        },
        [currentLang]
    );
    const loadCities = useCallback(
        async (search: string, _loaded: unknown, additional?: { page?: number }) => {
            const page = additional?.page ?? 1;
            const res = await registrationService.getCities({ page, per_page: PER_PAGE, search: search || undefined });
            const options = transformPaginatedResponse(res.data, currentLang);
            const meta = res.meta;
            const hasMore = !!(meta?.current_page != null && meta?.last_page != null && meta.current_page < meta.last_page);
            return { options, hasMore, additional: { page: page + 1 } };
        },
        [currentLang]
    );
    const loadSessionModes = useCallback(
        async (search: string, _loaded: unknown, additional?: { page?: number }) => {
            const page = additional?.page ?? 1;
            const res = await registrationService.getSessionModes({ page, per_page: PER_PAGE, search: search || undefined });
            const options = transformPaginatedResponse(res.data, currentLang);
            const meta = res.meta;
            const hasMore = !!(meta?.current_page != null && meta?.last_page != null && meta.current_page < meta.last_page);
            return { options, hasMore, additional: { page: page + 1 } };
        },
        [currentLang]
    );
    const loadNationalities = useCallback(
        async (search: string, _loaded: unknown, additional?: { page?: number }) => {
            const page = additional?.page ?? 1;
            const res = await registrationService.getNationalities({ page, per_page: PER_PAGE, search: search || undefined });
            const options = transformPaginatedResponse(res.data, currentLang);
            const meta = res.meta;
            const hasMore = !!(meta?.current_page != null && meta?.last_page != null && meta.current_page < meta.last_page);
            return { options, hasMore, additional: { page: page + 1 } };
        },
        [currentLang]
    );
    const loadMajors = useCallback(
        async (search: string, _loaded: unknown, additional?: { page?: number }) => {
            const page = additional?.page ?? 1;
            const res = await registrationService.getMajors({ page, per_page: PER_PAGE, search: search || undefined });
            const options = transformPaginatedResponse(res.data, currentLang);
            const meta = res.meta;
            const hasMore = !!(meta?.current_page != null && meta?.last_page != null && meta.current_page < meta.last_page);
            return { options, hasMore, additional: { page: page + 1 } };
        },
        [currentLang]
    );
    const loadAcademicQualifications = useCallback(
        async (search: string, _loaded: unknown, additional?: { page?: number }) => {
            const page = additional?.page ?? 1;
            const res = await registrationService.getAcademicQualifications({ page, per_page: PER_PAGE, search: search || undefined });
            const options = transformPaginatedResponse(res.data, currentLang);
            const meta = res.meta;
            const hasMore = !!(meta?.current_page != null && meta?.last_page != null && meta.current_page < meta.last_page);
            return { options, hasMore, additional: { page: page + 1 } };
        },
        [currentLang]
    );
    const loadNeighborhoods = useCallback(
        async (search: string, _loaded: unknown, additional?: { page?: number }) => {
            if (!cityId) return { options: [], hasMore: false, additional: { page: 1 } };
            const page = additional?.page ?? 1;
            const res = await registrationService.getNeighborhoods({ city_id: cityId as number, page, per_page: PER_PAGE, search: search || undefined });
            const options = transformPaginatedResponse(res.data, currentLang);
            const meta = res.meta;
            const hasMore = !!(meta?.current_page != null && meta?.last_page != null && meta.current_page < meta.last_page);
            return { options, hasMore, additional: { page: page + 1 } };
        },
        [currentLang, cityId]
    );
    const loadEntities = useCallback(
        async (search: string, _loaded: unknown, additional?: { page?: number }) => {
            if (!branchId || !mainProgramId) return { options: [], hasMore: false, additional: { page: 1 } };
            const page = additional?.page ?? 1;
            const res = await registrationService.getEntities({ branch_id: branchId as number, main_program_id: mainProgramId as number, page, per_page: PER_PAGE, search: search || undefined });
            const options = transformPaginatedResponse(res.data, currentLang);
            const meta = res.meta;
            const hasMore = !!(meta?.current_page != null && meta?.last_page != null && meta.current_page < meta.last_page);
            return { options, hasMore, additional: { page: page + 1 } };
        },
        [currentLang, branchId, mainProgramId]
    );
    const loadEducationProgramEntityTypes = useCallback(
        async (search: string, _loaded: unknown, additional?: { page?: number }) => {
            const page = additional?.page ?? 1;
            const res = await registrationService.getEducationProgramEntityTypes({ page, per_page: PER_PAGE, search: search || undefined });
            const options = transformPaginatedResponse(res.data, currentLang);
            const meta = res.meta;
            const hasMore = !!(meta?.current_page != null && meta?.last_page != null && meta.current_page < meta.last_page);
            return { options, hasMore, additional: { page: page + 1 } };
        },
        [currentLang]
    );
    const loadMemorizationProgramEntityTypes = useCallback(
        async (search: string, _loaded: unknown, additional?: { page?: number }) => {
            const page = additional?.page ?? 1;
            const res = await registrationService.getMemorizationProgramEntityTypes({ page, per_page: PER_PAGE, search: search || undefined });
            const options = transformPaginatedResponse(res.data, currentLang);
            const meta = res.meta;
            const hasMore = !!(meta?.current_page != null && meta?.last_page != null && meta.current_page < meta.last_page);
            return { options, hasMore, additional: { page: page + 1 } };
        },
        [currentLang]
    );
    const loadAcademicLevels = useCallback(
        async (search: string, _loaded: unknown, additional?: { page?: number }) => {
            const page = additional?.page ?? 1;
            const res = await registrationService.getAcademicLevels({ page, per_page: PER_PAGE, search: search || undefined });
            const options = transformPaginatedResponse(res.data, currentLang);
            const meta = res.meta;
            const hasMore = !!(meta?.current_page != null && meta?.last_page != null && meta.current_page < meta.last_page);
            return { options, hasMore, additional: { page: page + 1 } };
        },
        [currentLang]
    );
    const loadSpecifications = useCallback(
        async (search: string, _loaded: unknown, additional?: { page?: number }) => {
            const page = additional?.page ?? 1;
            const res = await registrationService.getSpecifications({ page, per_page: PER_PAGE, search: search || undefined });
            const options = transformPaginatedResponse(res.data, currentLang);
            const meta = res.meta;
            const hasMore = !!(meta?.current_page != null && meta?.last_page != null && meta.current_page < meta.last_page);
            return { options, hasMore, additional: { page: page + 1 } };
        },
        [currentLang]
    );
    const loadKinships = useCallback(
        async (search: string, _loaded: unknown, additional?: { page?: number }) => {
            const page = additional?.page ?? 1;
            const res = await registrationService.getKinships({ page, per_page: PER_PAGE, search: search || undefined });
            const options = transformPaginatedResponse(res.data, currentLang);
            const meta = res.meta;
            const hasMore = !!(meta?.current_page != null && meta?.last_page != null && meta.current_page < meta.last_page);
            return { options, hasMore, additional: { page: page + 1 } };
        },
        [currentLang]
    );

    const isFieldVisible = (field: JoinRequestFormField, prefix?: string): boolean => {
        if (field.depends_on?.value !== undefined) {
            const depValue = getFormValueByKey(formValues as Record<string, unknown>, field.depends_on.field, prefix);
            if (depValue !== field.depends_on.value) return false;
        }
        if (!field.visible_when) return true;
        for (const [depField, allowedValues] of Object.entries(field.visible_when)) {
            const currentValue = getFormValueByKey(formValues as Record<string, unknown>, depField, prefix);
            const allowed = (Array.isArray(allowedValues) ? allowedValues : []).map((v) => String(v));
            if (currentValue === undefined || currentValue === null || currentValue === '') return false;
            if (!allowed.includes(String(currentValue))) return false;
        }
        return true;
    };

    const isFieldDisabled = (field: JoinRequestFormField, prefix?: string): boolean => {
        if (field.disabled) return true;
        if (field.key === 'neighborhood_id') return !getFormValueByKey(formValues as Record<string, unknown>, 'city_id', prefix);
        if (field.key === 'entity_id') return !branchId || !mainProgramId;
        if (field.depends_on) {
            const depValue = getFormValueByKey(formValues as Record<string, unknown>, field.depends_on.field, prefix);
            if (field.depends_on.value !== undefined) return depValue !== field.depends_on.value;
            return !depValue;
        }
        return false;
    };

    const renderField = (field: JoinRequestFormField, prefix = ''): React.ReactNode => {
        const fieldName = prefix ? `${prefix}.${field.key}` : field.key;
        const fieldError = prefix ? (errors[prefix] as Record<string, { message?: string; ar?: { message?: string }; en?: { message?: string } }>)?.[field.key] : (errors[field.key] as { message?: string; ar?: { message?: string }; en?: { message?: string } } | undefined);
        if (!isFieldVisible(field, prefix)) return null;
        const isDisabled = isFieldDisabled(field, prefix);

        switch (field.type) {
            case 'text':
            case 'email':
            case 'number':
            case 'date':
                return (
                    <FormInput
                        key={field.key}
                        name={fieldName}
                        control={control}
                        label={extractLabel(field.label)}
                        type={field.type}
                        required={field.required}
                        error={fieldError?.message}
                        disabled={isDisabled}
                    />
                );
            case 'textarea':
                return (
                    <FormTextarea
                        key={field.key}
                        name={fieldName}
                        control={control}
                        label={extractLabel(field.label)}
                        required={field.required}
                        error={fieldError?.message}
                        rows={3}
                        disabled={isDisabled}
                    />
                );
            case 'boolean':
                return (
                    <FormCheckbox
                        key={field.key}
                        name={fieldName}
                        control={control}
                        label={extractLabel(field.label)}
                        required={field.required}
                        error={fieldError?.message}
                        disabled={isDisabled}
                    />
                );
            case 'file':
                return (
                    <FormFile
                        key={field.key}
                        name={fieldName}
                        control={control}
                        label={extractLabel(field.label)}
                        required={field.required}
                        error={fieldError?.message}
                        multiple={field.multiple}
                        accept={field.accept}
                        disabled={isDisabled}
                    />
                );
            case 'object': {
                const objectLabel = extractLabel(field.label);
                return (
                    <div key={field.key} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormInput name={`${fieldName}.ar`} control={control} label={`${objectLabel} (Arabic)`} required={field.required} error={fieldError?.ar?.message} disabled={isDisabled} />
                        <FormInput name={`${fieldName}.en`} control={control} label={`${objectLabel} (English)`} required={field.required} error={fieldError?.en?.message} disabled={isDisabled} />
                    </div>
                );
            }
            case 'select':
            case 'multiselect':
                if (field.options) {
                    let staticOptions: Array<{ value: string | number; label: string }> = [];
                    if (Array.isArray(field.options)) {
                        staticOptions = field.options.map((opt) => ({ value: opt, label: t(`common.${opt}`, opt as string) }));
                    } else if (typeof field.options === 'object') {
                        staticOptions = Object.values(field.options).map((val) => ({ value: String(val), label: String(val) }));
                    }
                    return (
                        <FormSelect
                            key={field.key}
                            name={fieldName}
                            control={control}
                            label={extractLabel(field.label)}
                            required={field.required}
                            options={staticOptions}
                            error={fieldError?.message}
                            isMulti={field.type === 'multiselect'}
                            isDisabled={isDisabled}
                        />
                    );
                }
                const loadOptionsMap: Record<string, typeof loadBranches> = {
                    branch_id: loadBranches,
                    main_program_id: loadMainPrograms,
                    city_id: loadCities,
                    session_mode_id: loadSessionModes,
                    nationality_id: loadNationalities,
                    major_id: loadMajors,
                    academic_qualification_id: loadAcademicQualifications,
                    neighborhood_id: loadNeighborhoods,
                    entity_id: loadEntities,
                    education_program_entity_type_id: loadEducationProgramEntityTypes,
                    memorization_program_entity_type_id: loadMemorizationProgramEntityTypes,
                    academic_level_id: loadAcademicLevels,
                    specification_id: loadSpecifications,
                    kinship_id: loadKinships
                };
                const loadOptions = loadOptionsMap[field.key];
                if (!loadOptions) return null;
                // Remount when dependencies change so entities/neighborhoods API is called with new branch/program or city
                const cacheKey =
                    field.key === 'entity_id'
                        ? `${field.key}-${String(branchId ?? '')}-${String(mainProgramId ?? '')}`
                        : field.key === 'neighborhood_id'
                        ? `${field.key}-${String(cityId ?? '')}`
                        : field.key;
                return (
                    <FormAsyncPaginate
                        key={cacheKey}
                        name={fieldName}
                        control={control}
                        label={extractLabel(field.label)}
                        required={field.required}
                        loadOptions={loadOptions}
                        error={fieldError?.message}
                        isDisabled={isDisabled}
                        isMulti={field.type === 'multiselect'}
                        placeholder={t('common.select', 'Select an option')}
                        defaultAdditional={{ page: 1 }}
                    />
                );
            case 'group':
                return (
                    <div key={field.key} className="border rounded-lg p-4 space-y-3 bg-gray-50">
                        <h3 className="text-base font-semibold text-gray-800 mb-3">{extractLabel(field.label)}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {field.fields?.map((subField) => renderField(subField, fieldName))}
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    const renderFieldWrapper = (field: JoinRequestFormField) => {
        const content = renderField(field);
        if (content == null) return null;
        const isFullWidth = ['textarea', 'file', 'object', 'group'].includes(field.type);
        return (
            <div key={field.key} className={isFullWidth ? 'col-span-full' : ''}>
                {content}
                {(field.note || field.notes) && <p className="mt-1 text-xs text-gray-500 italic">{extractLabel(field.note || field.notes)}</p>}
            </div>
        );
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {fields.map((field) => renderFieldWrapper(field))}
        </div>
    );
};

export default DynamicFormRenderer;
