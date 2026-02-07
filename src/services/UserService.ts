import type { User } from "../types/User";
import apiClient from "./ApiClient";
import { showSuccessToast, showErrorToast } from "../utils/toast";

const API_ENDPOINT = '/users';

// Local cache to simulate persistence during the session
let localCache: User[] | null = null;

// Simulate network latency for better UX (skeletons)
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const UserService = {
    getUsers: async (): Promise<User[]> => {
        await delay(500); // Ensure skeleton is visible
        if (localCache) {
            return localCache;
        }

        try {
            const data = await apiClient.get<{ users: any[] }>(API_ENDPOINT);
            // Map API response to our User type and ensure ID is string
            localCache = data.users.map((u: any) => ({
                ...u,
                id: String(u.id)
            }));
            return localCache || [];
        } catch (error) {
            console.error('Failed to fetch users:', error);
            showErrorToast('Failed to fetch users');
            return [];
        }
    },

    createUser: async (user: Omit<User, 'id'>): Promise<User> => {
        await delay(500);
        try {
            const newUser = await apiClient.post<any, any>(`${API_ENDPOINT}/add`, user);
            
            // Allow for local simulation even if API fails or returns mock data
            const simulatedUser = { ...user, id: String(newUser.id || crypto.randomUUID()) } as User;
            
            if (localCache) {
                localCache.push(simulatedUser);
            } else {
                localCache = [simulatedUser];
            }
            
            showSuccessToast('User created successfully');
            return simulatedUser;
        } catch (error) {
            console.error('Failed to create user:', error);
            showErrorToast('Failed to create user');
            throw error;
        }
    },

    updateUser: async (id: string, updatedUser: Partial<User>): Promise<User> => {
        await delay(500);
        try {
            // Note: dummyjson.com might return 404 for IDs that don't exist in their DB
            await apiClient.put(`${API_ENDPOINT}/${id}`, updatedUser).catch(e => console.warn('API update failed (expected for local items):', e));

            if (!localCache) await UserService.getUsers();
            
            const index = localCache!.findIndex(u => u.id === id);
            if (index === -1) throw new Error('User not found');
            
            const mergedUser = { ...localCache![index], ...updatedUser };
            localCache![index] = mergedUser;
            
            showSuccessToast('User updated successfully');
            return mergedUser;
        } catch (error) {
             console.error('Failed to update user:', error);
             showErrorToast('Failed to update user');
             throw error;
        }
    },

    deleteUser: async (id: string): Promise<void> => {
        await delay(500);
        try {
            await apiClient.delete(`${API_ENDPOINT}/${id}`).catch(e => console.warn('API delete failed (expected for local items):', e));

             if (!localCache) await UserService.getUsers();
             
             localCache = localCache!.filter(u => u.id !== id);
             showSuccessToast('User deleted successfully');
        } catch (error) {
            console.error('Failed to delete user:', error);
            showErrorToast('Failed to delete user');
            throw error;
        }
    }
};
