// Mock API với setTimeout để simulate API call

export interface MockApiOptions {
  delay?: number; // milliseconds
  shouldFail?: boolean;
  errorMessage?: string;
  data?: any;
}

// Mock API call với delay
export async function mockApiCall<T = any>(options: MockApiOptions = {}): Promise<T> {
  const {
    delay = 1000,
    shouldFail = false,
    errorMessage = 'API call failed',
    data = null,
  } = options;

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error(errorMessage));
      } else {
        resolve(data as T);
      }
    }, delay);
  });
}

// Mock API với fetch-like interface
export async function mockFetch<T = any>(
  url: string,
  options: MockApiOptions & { method?: string; body?: any } = {}
): Promise<{ data: T; status: number }> {
  const { delay = 1000, shouldFail = false, errorMessage, data } = options;

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error(errorMessage || `Failed to fetch ${url}`));
      } else {
        resolve({
          data: (data || { success: true, message: 'Success' }) as T,
          status: 200,
        });
      }
    }, delay);
  });
}

// Mock login API
export async function mockLoginApi(data: { username: string; password: string }) {
  return mockFetch('/api/auth/login', {
    delay: 1500,
    shouldFail: data.username !== 'admin' || data.password !== '123456',
    errorMessage: 'Sai tên đăng nhập hoặc mật khẩu',
    data: {
      token: 'mock-jwt-token-12345',
      user: {
        id: '1',
        username: data.username,
        email: `${data.username}@example.com`,
      },
    },
  });
}

// Mock register API
export async function mockRegisterApi(data: {
  username: string;
  email: string;
  password: string;
}) {
  return mockFetch('/api/auth/register', {
    delay: 2000,
    shouldFail: data.username === 'admin', // Username already exists
    errorMessage: 'Tên đăng nhập đã tồn tại',
    data: {
      success: true,
      message: 'Đăng ký thành công',
      user: {
        id: '2',
        username: data.username,
        email: data.email,
      },
    },
  });
}

// Mock get users API
export async function mockGetUsersApi() {
  return mockFetch('/api/users', {
    delay: 1000,
    data: {
      users: [
        { id: '1', name: 'User 1', email: 'user1@example.com' },
        { id: '2', name: 'User 2', email: 'user2@example.com' },
        { id: '3', name: 'User 3', email: 'user3@example.com' },
      ],
      total: 3,
    },
  });
}

// Mock submit form API
export async function mockSubmitFormApi(formData: Record<string, any>) {
  return mockFetch('/api/form/submit', {
    delay: 1500,
    shouldFail: false,
    data: {
      success: true,
      message: 'Gửi form thành công',
      data: formData,
    },
  });
}
