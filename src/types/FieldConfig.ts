export type FieldType = 'text' | 'email' | 'tel' | 'number' | 'date';

export interface FieldConfig {
    name: string;
    label: string;
    type: FieldType;
    required?: boolean;
    pattern?: RegExp;
    errorMessage?: string;
    placeholder?: string;
}
