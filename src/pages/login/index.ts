import { createForm, createFieldFromElement } from '@components/form';
import { validators } from '@/utils/validation';
import { mockLoginApi } from '@/utils/api-mock';
import { showLoading, hideLoading } from '@/services/loading';
import { showSuccessToast, showErrorToast } from '@/services/toast';
import { navigateTo } from '@/routes';
import { setAuth, isAuthenticated } from '@/context/app.context';
import { createComponent } from '@/utils/html';
import loginHTML from './login.html?raw';
import { setTestContext } from '@/context';
import { navigateToNew } from '@/routes/test';

// Login Page Component - giống React
export default function renderLoginPage(): HTMLElement {
  // Nếu đã đăng nhập, redirect về home
  if (isAuthenticated()) {
    navigateTo('/');
    return document.createElement('div');
  }

  // Tạo component (không có props)
  const loginPage = createComponent(loginHTML);

  // Setup form sau khi element được append vào DOM
  setTimeout(() => {
    setupLoginForm(loginPage);
  }, 0);

  return loginPage;
}

// Setup form
function setupLoginForm(loginPage: HTMLElement): void {
  const form = loginPage.querySelector('#login-form') as HTMLFormElement;
  if (!form) return;

  // Validation schema
  const schema = {
    username: [
      validators.required('Vui lòng nhập tên đăng nhập'),
      validators.minLength(3, 'Tên đăng nhập tối thiểu 3 ký tự'),
    ],
    password: [
      validators.required('Vui lòng nhập mật khẩu'),
      validators.minLength(6, 'Mật khẩu tối thiểu 6 ký tự'),
    ],
  };

  // Tạo field instances từ HTML elements đã có sẵn
  const usernameInput = form.querySelector('#username') as HTMLInputElement;
  const passwordInput = form.querySelector('#password') as HTMLInputElement;
  const usernameError = form.querySelector('#username-error') as HTMLElement;
  const passwordError = form.querySelector('#password-error') as HTMLElement;

  // Set initial values nếu cần
  if (usernameInput) usernameInput.value = '';
  if (passwordInput) passwordInput.value = '';

  // Tạo form instance - chỉ xử lý logic, giữ nguyên HTML
  createForm({
    fields: [
      createFieldFromElement(usernameInput, usernameError),
      createFieldFromElement(passwordInput, passwordError),
    ],
    schema,
    formElement: form, // Sử dụng form element có sẵn
    submitButton: form.querySelector('button[type="submit"]') as HTMLButtonElement,
    onSubmit: handleLogin,
  });
}

// Handle login
async function handleLogin(data: Record<string, string>): Promise<void> {
  try {
    showLoading();
    // Mock API call
    const response = await mockLoginApi({
      username: data.username,
      password: data.password,
    });

    console.log(response);

    // Save to localStorage
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.user));

    // Update context
    setAuth(response.data.user, response.data.token);
    
    setTestContext('user', response.data.user );

    showSuccessToast('Đăng nhập thành công!');

    // Navigate to home after 1 second
    setTimeout(() => {
      navigateToNew('/');
    }, 1000);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Đăng nhập thất bại';
    showErrorToast(message);
  } finally {
    hideLoading();
  }
}
