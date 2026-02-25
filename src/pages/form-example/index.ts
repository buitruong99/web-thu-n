import { createForm, createFieldFromElement } from '@components/form';
import { validators } from '@/utils/validation';
import { mockSubmitFormApi } from '@/utils/api-mock';
import { showLoading, hideLoading } from '@/services/loading';
import { showSuccessToast, showErrorToast } from '@/services/toast';
import { createComponent } from '@/utils/html';
import formHTML from './form.html?raw';

// Form Example Page Component - giống React
export default function renderFormExamplePage(): HTMLElement {
  // Tạo component (không có props)
  const formPage = createComponent(formHTML);

  // Setup form sau khi element được append vào DOM
  setTimeout(() => {
    setupForm(formPage);
  }, 0);

  return formPage;
}

// Setup form
function setupForm(formPage: HTMLElement): void {
  const form = formPage.querySelector('#example-form') as HTMLFormElement;
  if (!form) return;

  // Validation schema
  const schema = {
    username: [
      validators.required('Vui lòng nhập tên đăng nhập'),
      validators.minLength(3, 'Tối thiểu 3 ký tự'),
    ],
    email: [
      validators.required('Vui lòng nhập email'),
      validators.email('Email không hợp lệ'),
    ],
    password: [
      validators.required('Vui lòng nhập mật khẩu'),
      validators.minLength(6, 'Mật khẩu tối thiểu 6 ký tự'),
    ],
    country: [
      validators.required('Vui lòng chọn quốc gia'),
    ],
    bio: [
      validators.maxLength(200, 'Mô tả tối đa 200 ký tự'),
    ],
  };

  // Tạo field instances từ HTML elements
  const usernameInput = form.querySelector('#username') as HTMLInputElement;
  const emailInput = form.querySelector('#email') as HTMLInputElement;
  const passwordInput = form.querySelector('#password') as HTMLInputElement;
  const countrySelect = form.querySelector('#country') as HTMLSelectElement;
  const bioTextarea = form.querySelector('#bio') as HTMLTextAreaElement;

  const usernameError = form.querySelector('#username-error') as HTMLElement;
  const emailError = form.querySelector('#email-error') as HTMLElement;
  const passwordError = form.querySelector('#password-error') as HTMLElement;
  const countryError = form.querySelector('#country-error') as HTMLElement;
  const bioError = form.querySelector('#bio-error') as HTMLElement;

  if (usernameInput) usernameInput.value = 'admin';
  if (emailInput) emailInput.value = 'admin@example.com';
  if (countrySelect) countrySelect.value = 'vn';


  // Tạo form instance - chỉ xử lý logic, giữ nguyên HTML
  createForm({
    fields: [
      createFieldFromElement(usernameInput, usernameError),
      createFieldFromElement(emailInput, emailError),
      createFieldFromElement(passwordInput, passwordError),
      createFieldFromElement(countrySelect, countryError),
      createFieldFromElement(bioTextarea, bioError),
    ],
    schema,
    formElement: form, // Sử dụng form element có sẵn
    submitButton: form.querySelector('button[type="submit"]') as HTMLButtonElement,
    onSubmit: handleFormSubmit,
  });
}

// Handle form submit
async function handleFormSubmit(data: Record<string, string>): Promise<void> {
  try {
    showLoading();

    const response = await mockSubmitFormApi(data);

    showSuccessToast('Gửi form thành công!');
    console.log('Response:', response.data);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Có lỗi xảy ra';
    showErrorToast(message);
  } finally {
    hideLoading();
  }
}
