import { validateField } from '@/utils/validation';
import { ValidationSchema } from '@/utils/validation';

export interface FormInputOptions {
  name: string;
  type?: string;
  label: string;
  placeholder?: string;
  value?: string;
  required?: boolean;
  schema?: ValidationSchema;
}

// Create input field cho form - đơn giản
export function createInput(options: FormInputOptions): {
  container: HTMLElement;
  input: HTMLInputElement;
  getValue: () => string;
} {
  const container = document.createElement('div');
  container.className = 'form-field';

  // Label
  const label = document.createElement('label');
  label.textContent = options.label;
  if (options.required) {
    label.innerHTML += ' <span class="required">*</span>';
  }
  container.appendChild(label);

  // Input
  const input = document.createElement('input');
  input.type = options.type || 'text';
  input.name = options.name;
  input.id = options.name;
  input.placeholder = options.placeholder || '';
  input.value = options.value || '';
  input.className = 'form-input';
  container.appendChild(input);

  // Error message
  const errorMsg = document.createElement('div');
  errorMsg.className = 'form-error';
  errorMsg.style.cssText = 'color: red; font-size: 12px; margin-top: 4px; display: none;';
  container.appendChild(errorMsg);

  // Validate on input
  input.addEventListener('input', () => {
    if (options.schema && options.schema[options.name]) {
      const error = validateField(input.value, options.schema[options.name]);
      if (error) {
        errorMsg.textContent = error;
        errorMsg.style.display = 'block';
        input.style.borderColor = 'red';
      } else {
        errorMsg.style.display = 'none';
        input.style.borderColor = '';
      }
    }
  });

  return {
    container,
    input,
    getValue: () => input.value,
  };
}
