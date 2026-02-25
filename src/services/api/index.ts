export interface ApiConfig {
    baseURL?: string;
    timeout?: number;
    headers?: Record<string, string>;
}

export interface ApiResponse<T = any> {
    data: T;
    status: number;
    message?: string;
}

// State
let baseURL: string;
let timeout: number;
let defaultHeaders: Record<string, string>;

// Initialize API service
export function initApiService(_config?: ApiConfig): void {
    baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';
    timeout = 30000;
    defaultHeaders = {
        'Content-Type': 'application/json',
    };
    // Config can be used to override default settings if needed
}

// Private function to make request
async function makeRequest<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<ApiResponse<T>> {
    if (!baseURL) {
        throw new Error('ApiService not initialized. Call initApiService() first.');
    }

    const url = `${baseURL}${endpoint}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
        const response = await fetch(url, {
            ...options,
            headers: {
                ...defaultHeaders,
                ...options.headers,
            },
            signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return {
            data,
            status: response.status,
        };
    } catch (error) {
        clearTimeout(timeoutId);
        throw error;
    }
}

// Public API functions
export async function apiGet<T>(
    endpoint: string,
    headers?: Record<string, string>
): Promise<ApiResponse<T>> {
    return makeRequest<T>(endpoint, {
        method: 'GET',
        headers,
    });
}

export async function apiPost<T>(
    endpoint: string,
    body?: any,
    headers?: Record<string, string>
): Promise<ApiResponse<T>> {
    return makeRequest<T>(endpoint, {
        method: 'POST',
        body: JSON.stringify(body),
        headers,
    });
}

export async function apiPut<T>(
    endpoint: string,
    body?: any,
    headers?: Record<string, string>
): Promise<ApiResponse<T>> {
    return makeRequest<T>(endpoint, {
        method: 'PUT',
        body: JSON.stringify(body),
        headers,
    });
}

export async function apiDelete<T>(
    endpoint: string,
    headers?: Record<string, string>
): Promise<ApiResponse<T>> {
    return makeRequest<T>(endpoint, {
        method: 'DELETE',
        headers,
    });
}

// Legacy getApiService for backward compatibility
export function getApiService() {
    return {
        get: apiGet,
        post: apiPost,
        put: apiPut,
        delete: apiDelete,
    };
}
