import { Control, FieldValues } from 'react-hook-form';
import React from 'react';

export interface AppDate {
    gregorian: string;
    hijri: string;
    hijri_indic: string;
}

export type DateFormatPreference = 'gregorian' | 'hijri' | 'hijri_indic';

export interface BilingualName {
    en?: string;
    ar?: string;
}

export interface Entity {
    id: number;
    name?: BilingualName;
    [key: string]: unknown;
}

export interface User {
    id: number;
    guid?: string | null;
    name?: string | BilingualName;
    email?: string;
    phone?: string;
    status?: boolean;
    locale?: string;
    roles?: string[];
    permissions?: string[];
    entity?: Entity;
    [key: string]: unknown;
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    setUser: (user: User | null, token?: string) => void;
    setLoading: (isLoading: boolean) => void;
    logout: () => void;
    updateUser: (updatedFields: Partial<User>) => void;
    hasRole: (role: string) => boolean;
    hasAnyRole: (roles: string[]) => boolean;
    hasPermission: (permission: string) => boolean;
    hasAnyPermission: (permissions: string[]) => boolean;
    initializeAuth: () => string | null;
}

export interface ApiError {
    status?: number;
    message?: string;
    data?: unknown;
    errors?: Record<string, string[]>;
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
    children: React.ReactNode;
    className?: string;
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
    required?: boolean;
    containerClassName?: string;
    className?: string;
}

export interface SelectOption {
    value: string | number;
    label: string;
}

export interface FormInputProps<T extends FieldValues = FieldValues> {
    name: string;
    control: Control<T>;
    label?: string;
    required?: boolean;
    error?: string;
    type?: string;
    [key: string]: unknown;
}

export interface FormSelectProps<T extends FieldValues = FieldValues> {
    name: string;
    control: Control<T>;
    label?: string;
    required?: boolean;
    options?: SelectOption[];
    error?: string;
    placeholder?: string;
    isMulti?: boolean;
    isDisabled?: boolean;
    [key: string]: unknown;
}

export interface MenuItem {
    path: string;
    label?: string;
    labelKey?: string;
    roles?: string[];
    permissions?: string[];
    icon?: string;
    subItems?: MenuItem[];
}

export interface LoaderProps {
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

export interface ErrorBoundaryProps {
    children: React.ReactNode;
}

export interface ErrorBoundaryState {
    hasError: boolean;
    error: Error | null;
}

// Table Components
export interface TableColumn<T = unknown> {
    header: string;
    accessor?: string | ((row: T) => React.ReactNode);
    cell?: (row: T) => React.ReactNode;
    cellClassName?: string;
    minWidth?: number | string;
}

export interface TableActionButtons<T = unknown> {
    showView?: boolean;
    showEdit?: boolean;
    showDelete?: boolean;
    onView?: (row: T) => void;
    onEdit?: (row: T) => void;
    onDelete?: (row: T) => void;
    isDeleting?: boolean;
    getRowId?: (row: T) => number | string;
}

export interface TableProps<T = unknown> {
    columns?: TableColumn<T>[];
    data?: T[];
    loading?: boolean;
    emptyMessage?: string;
    className?: string;
    scrollable?: boolean;
    actionButtons?: TableActionButtons<T>;
}

export interface PaginationProps {
    currentPage?: number;
    totalPages?: number;
    perPage?: number;
    total?: number;
    onPageChange: (page: number) => void;
    onPerPageChange?: (perPage: number) => void;
    className?: string;
}

export interface IconBaseProps extends React.SVGProps<SVGSVGElement> {
    width?: number | string;
    height?: number | string;
    viewBox?: string;
    fill?: string;
    stroke?: string;
    strokeWidth?: number | string;
    className?: string;
    children?: React.ReactNode;
}

export interface IconProps extends Omit<IconBaseProps, 'children'> {
    className?: string;
}
