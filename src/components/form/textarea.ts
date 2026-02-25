import { validateField } from '@/utils/validation';
import { ValidationSchema } from '@/utils/validation';

export interface FormTextareaOptions {
  name: string;
  label: string;
  placeholder?: string;
  value?: string;
  rows?: number;
  required?: boolean;
  schema?: ValidationSchema;
}

// Create textarea field cho form - đơn giản
export function createTextarea(options: FormTextareaOptions): {
  container: HTMLElement;
  textarea: HTMLTextAreaElement;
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

  // Textarea
  const textarea = document.createElement('textarea');
  textarea.name = options.name;
  textarea.id = options.name;
  textarea.placeholder = options.placeholder || '';
  textarea.value = options.value || '';
  textarea.className = 'form-input';
  textarea.rows = options.rows || 4;
  container.appendChild(textarea);

  // Error message
  const errorMsg = document.createElement('div');
  errorMsg.className = 'form-error';
  errorMsg.style.cssText = 'color: red; font-size: 12px; margin-top: 4px; display: none;';
  container.appendChild(errorMsg);

  // Validate on input
  textarea.addEventListener('input', () => {
    if (options.schema && options.schema[options.name]) {
      const error = validateField(textarea.value, options.schema[options.name]);
      if (error) {
        errorMsg.textContent = error;
        errorMsg.style.display = 'block';
        textarea.style.borderColor = 'red';
      } else {
        errorMsg.style.display = 'none';
        textarea.style.borderColor = '';
      }
    }
  });

  return {
    container,
    textarea,
    getValue: () => textarea.value,
  };
}
