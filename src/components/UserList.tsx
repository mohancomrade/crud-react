import React, { useEffect, useState, useRef } from 'react';
import { UserService } from '../services/UserService';
import type { User } from '../types/User';
import { UserFormModal } from './UserFormModal';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { Dialog } from 'primereact/dialog';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { formFields } from '../config/formFields';
import { TableSkeleton } from './TableSkeleton';

export const UserList: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [modalVisible, setModalVisible] = useState(false);
    const [deleteDialogVisible, setDeleteDialogVisible] = useState(false);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [userToDelete, setUserToDelete] = useState<User | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const toast = useRef<Toast>(null);

    const loadUsers = async () => {
        setLoading(true);
        try {
            const data = await UserService.getUsers();
            setUsers(data);
        } catch (error) {
            toast.current?.show({ severity: 'error', summary: 'Error', detail: 'Failed to load users' });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadUsers();
    }, []);

    const openNew = () => {
        setSelectedUser(null);
        setModalVisible(true);
    };

    const editUser = (user: User) => {
        setSelectedUser(user);
        setModalVisible(true);
    };

    const deleteUser = (user: User) => {
        setUserToDelete(user);
        setDeleteDialogVisible(true);
    };

    const confirmDeleteUser = async () => {
        if (!userToDelete) return;
        setIsDeleting(true);
        try {
            await UserService.deleteUser(userToDelete.id);
            setDeleteDialogVisible(false);
            setUserToDelete(null);
            loadUsers();
        } catch (error) {
            // Error toast handled by service
        } finally {
            setIsDeleting(false);
        }
    };

    const actionBodyTemplate = (rowData: User) => {
        return (
            <div className="flex gap-2">
                <Button icon="pi pi-pencil" rounded text severity="info" aria-label="Edit" onClick={() => editUser(rowData)} />
                <Button icon="pi pi-trash" rounded text severity="danger" aria-label="Delete" onClick={() => deleteUser(rowData)} />
            </div>
        );
    };

    return (
        <div className=" bg-gray-50 min-h-screen">
            <Toast ref={toast} />
            {/* Remove ConfirmDialog as we use custom Dialog now */}

            <div className="card bg-white rounded-lg shadow-md">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800 ">User Management</h1>
                    <Button label="New User" icon="pi pi-plus" className='bg-[#2563eb]' onClick={openNew} />
                </div>

                {!loading ? (
                    users.length > 0 ? (
                        <DataTable value={users} responsiveLayout="scroll" emptyMessage="No users found." className="p-datatable-sm">
                            {formFields.map(field => (
                                // Dynamically render columns based on config!
                                <Column key={field.name} field={field.name} header={field.label} sortable />
                            ))}
                            <Column header="Actions" body={actionBodyTemplate} exportable={false} style={{ minWidth: '8rem' }}></Column>
                        </DataTable>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-10">
                            <img src={new URL('../assets/no-data.png', import.meta.url).href} alt="No data found" className="w-[500px] mb-4" />
                            <p className="text-gray-500 text-lg">No users found. Add a new user to get started.</p>
                        </div>
                    )
                ) : (
                    <TableSkeleton />
                )}
            </div>

            <UserFormModal
                visible={modalVisible}
                onHide={() => setModalVisible(false)}
                userToEdit={selectedUser}
                onUserSaved={loadUsers}
            />

            <Dialog
                visible={deleteDialogVisible}
                style={{ width: '450px' }}
                header="" // No default header
                modal
                className="p-fluid"
                onHide={() => setDeleteDialogVisible(false)}
                showHeader={false}
                contentClassName="!p-0 !rounded-[5px]"
                blockScroll
            >
                <div className="p-6">
                    <div className="flex items-start gap-4">
                        <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">Delete User</h3>
                            <p className="text-sm text-gray-500 mb-2">
                                Are you sure you want to delete <span className="font-semibold text-gray-700">{userToDelete?.firstName} {userToDelete?.lastName}</span>?
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-[10px] mt-4 justify-end px-6 pb-6">
                        <Button
                            label="Cancel"
                            onClick={() => setDeleteDialogVisible(false)}
                            className="p-button-outlined p-button-secondary !border-gray-300 !text-gray-700 !font-medium w-[100px]"
                        />
                        <Button
                            label="Delete User"
                            onClick={confirmDeleteUser}
                            className="!bg-[#dc2626] !border-[#dc2626] !text-white !font-medium w-[170px]"
                            autoFocus
                            loading={isDeleting}
                        />
                    </div>
                </div>
            </Dialog>
        </div>
    );
};
