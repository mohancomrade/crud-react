export interface User {
    id: string;
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    [key: string]: any; // Allow for extensibility
}
