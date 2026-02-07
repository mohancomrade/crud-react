
import axios, {
    type AxiosInstance,
    type AxiosRequestConfig,
    AxiosHeaders,
} from "axios";
import { showErrorToast } from "../utils/toast";

class ApiClient {
    private static instance: ApiClient;
    private axiosInstance: AxiosInstance;

    private constructor(axiosInstance: AxiosInstance) {
        this.axiosInstance = axiosInstance;
        this.axiosInstance.interceptors.request.use((config) => {
            if (!config.headers) config.headers = new AxiosHeaders();
            return config;
        });

        this.axiosInstance.interceptors.response.use(
            (response) => response,
            async (error) => {
                console.log("API Error", error);
                
                if (error?.response?.status === 401) {
                    showErrorToast("Session Expired");
                }

                if (error?.message) {
                    // showErrorToast(error.message); // Optional: global error toast
                }

                return Promise.reject(error);
            }
        );
    }

    public static getInstance(): ApiClient {
        if (!ApiClient.instance) {
            ApiClient.instance = new ApiClient(
                axios.create({
                    baseURL: 'https://dummyjson.com', // Using proxy or absolute URLs
                    headers: {
                        'Content-Type': 'application/json'
                    }
                })
            );
        }
        return ApiClient.instance;
    }

    get axios(): AxiosInstance {
        return this.axiosInstance;
    }

    async get<T = unknown>(
        endPoint: string,
        config?: AxiosRequestConfig
    ): Promise<T> {
        const result = await this.axiosInstance.get(endPoint, config);
        return result.data as T;
    }

    async post<T = unknown, P = unknown>(
        endPoint: string,
        payload?: P,
        config?: AxiosRequestConfig
    ): Promise<T> {
        const result = await this.axiosInstance.post(endPoint, payload, config);
        return result.data as T;
    }

    async patch<T = unknown, P = unknown>(
        endPoint: string,
        payload?: P,
        config?: AxiosRequestConfig
    ): Promise<T> {
        const result = await this.axiosInstance.patch(endPoint, payload, config);
        return result.data as T;
    }

    async put<T = unknown, P = unknown>(
        endPoint: string,
        payload?: P,
        config?: AxiosRequestConfig
    ): Promise<T> {
        const result = await this.axiosInstance.put(endPoint, payload, config);
        return result.data as T;
    }

    async delete<T = unknown, P = unknown>(
        endPoint: string,
        payload?: P,
        config?: AxiosRequestConfig
    ): Promise<T> {
        const finalConfig: AxiosRequestConfig | undefined =
            payload !== undefined ? { ...(config || {}), data: payload } : config;
        const result = await this.axiosInstance.delete(endPoint, finalConfig);
        return result.data as T;
    }
}

const apiClient = ApiClient.getInstance();
export default apiClient;
