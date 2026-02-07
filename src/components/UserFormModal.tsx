import React, { useEffect } from 'react';
import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import { useForm, Controller } from 'react-hook-form';
import type { User } from '../types/User';
import { formFields } from '../config/formFields';
import { DynamicField } from './DynamicField';
import { UserService } from '../services/UserService';

interface UserFormModalProps {
    visible: boolean;
    onHide: () => void;
    userToEdit?: User | null;
    onUserSaved: () => void;
}

export const UserFormModal: React.FC<UserFormModalProps> = ({ visible, onHide, userToEdit, onUserSaved }) => {
    const { control, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<any>({
        defaultValues: {},
        mode: 'onBlur'
    });

    useEffect(() => {
        if (visible) {
            if (userToEdit) {
                reset(userToEdit);
            } else {
                // Explicitly reset all fields to empty strings to clear previous values
                const defaultValues: any = {};
                formFields.forEach(field => {
                    defaultValues[field.name] = '';
                });
                reset(defaultValues);
            }
        }
    }, [visible, userToEdit, reset]);

    const onSubmit = async (data: any) => {
        try {
            if (userToEdit) {
                await UserService.updateUser(userToEdit.id, data);
            } else {
                await UserService.createUser(data);
            }
            onUserSaved();
            onHide();
        } catch (error) {
            console.error('Failed to save user', error);
        }
    };

    const footer = (
        <div>
            <Button label="Cancel" icon="pi pi-times" onClick={onHide} className="p-button-text" disabled={isSubmitting} />
            <Button label="Save" icon="pi pi-check" onClick={handleSubmit(onSubmit)} disabled={isSubmitting} loading={isSubmitting} autoFocus />
        </div>
    );

    return (
        <Dialog 
            header={userToEdit ? 'Edit User' : 'Add User'} 
            visible={visible} 
            style={{ width: '50vw' }} 
            breakpoints={{ '960px': '75vw', '641px': '90vw' }}
            modal 
            className="p-fluid" 
            footer={footer} 
            onHide={onHide}
            blockScroll
        >
            <div className="p-4">
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                    {formFields.map(field => (
                        <Controller
                            key={field.name}
                            name={field.name}
                            control={control}
                            rules={{
                                required: field.required ? (field.errorMessage || 'This field is required') : false,
                                pattern: field.pattern ? {
                                    value: field.pattern,
                                    message: field.errorMessage || 'Invalid format'
                                } : undefined
                            }}
                            render={({ field: { onChange, value } }) => (
                                <DynamicField
                                    field={field}
                                    value={value || ''} // Ensure controlled component
                                    onChange={onChange}
                                    error={errors[field.name]?.message as string}
                                />
                            )}
                        />
                    ))}
                </form>
            </div>
        </Dialog>
    );
};
