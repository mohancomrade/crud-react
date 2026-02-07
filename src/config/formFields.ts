import type { FieldConfig } from "../types/FieldConfig";

export const formFields: FieldConfig[] = [
    {
        name: 'firstName',
        label: 'First Name',
        type: 'text',
        required: true,
        errorMessage: 'First name is required'
    },
    {
        name: 'lastName',
        label: 'Last Name',
        type: 'text',
        required: true,
        errorMessage: 'Last name is required'
    },
    {
        name: 'email',
        label: 'Email Address',
        type: 'email',
        required: true,
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        errorMessage: 'Please enter a valid email address'
    },
    {
        name: 'phone',
        label: 'Phone Number',
        type: 'tel',
        required: true,
        pattern: /^\+?[\d\s-]{10,}$/,
        errorMessage: 'Please enter a valid phone number'
    }
];
