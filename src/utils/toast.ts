
type ToastType = 'success' | 'info' | 'warn' | 'error';

interface ToastEvent {
    severity: ToastType;
    summary: string;
    detail: string;
    life?: number;
}

type ToastListener = (event: ToastEvent) => void;

const listeners: ToastListener[] = [];

export const toast = {
    on: (listener: ToastListener) => {
        listeners.push(listener);
    },
    off: (listener: ToastListener) => {
        const index = listeners.indexOf(listener);
        if (index > -1) {
            listeners.splice(index, 1);
        }
    },
    emit: (severity: ToastType, summary: string, detail: string, life: number = 3000) => {
        const event: ToastEvent = { severity, summary, detail, life };
        listeners.forEach(listener => listener(event));
    }
};

export const showSuccessToast = (message: string) => {
    toast.emit('success', 'Success', message);
};

export const showErrorToast = (message: string) => {
    toast.emit('error', 'Error', message);
};
