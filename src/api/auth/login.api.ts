import { apiPost } from '@/services/api';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    username: string;
    email: string;
  };
}

export async function loginApi(data: LoginRequest) {
  const response = await apiPost<LoginResponse>('/auth/login', data);
  return response.data;
}
