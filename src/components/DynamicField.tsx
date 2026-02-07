import React from 'react';
import type { FieldConfig } from '../types/FieldConfig';
import { InputText } from 'primereact/inputtext';
import { classNames } from 'primereact/utils';

interface DynamicFieldProps {
    field: FieldConfig;
    value: string;
    onChange: (value: string) => void;
    error?: string;
}

export const DynamicField: React.FC<DynamicFieldProps> = ({ field, value, onChange, error }) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange(e.target.value);
    };

    return (
        <div className="flex flex-col gap-2 mb-[15px] ">
            <label htmlFor={field.name} className="font-semibold text-gray-700 mb-[2px]">
                {field.label} {field.required && <span className="text-[red]">*</span>}
            </label>
            <InputText
                id={field.name}
                value={value}
                onChange={handleChange}
                type={field.type}
                placeholder={field.placeholder}
                className={classNames('w-full', { 'p-invalid': !!error })}
                aria-describedby={`${field.name}-help`}
            />
            {error && <small id={`${field.name}-help`} className="text-[red]">{error}</small>}
        </div>
    );
};
