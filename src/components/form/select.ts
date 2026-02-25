import { validateField } from '@/utils/validation';
import { ValidationSchema } from '@/utils/validation';

export interface FormSelectOptions {
  name: string;
  label: string;
  options: { value: string; label: string }[];
  value?: string;
  required?: boolean;
  schema?: ValidationSchema;
}

// Create select field cho form - đơn giản
export function createSelect(options: FormSelectOptions): {
  container: HTMLElement;
  select: HTMLSelectElement;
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

  // Select
  const select = document.createElement('select');
  select.name = options.name;
  select.id = options.name;
  select.className = 'form-input';
  container.appendChild(select);

  // Options
  options.options.forEach((opt) => {
    const option = document.createElement('option');
    option.value = opt.value;
    option.textContent = opt.label;
    select.appendChild(option);
  });

  select.value = options.value || '';

  // Error message
  const errorMsg = document.createElement('div');
  errorMsg.className = 'form-error';
  errorMsg.style.cssText = 'color: red; font-size: 12px; margin-top: 4px; display: none;';
  container.appendChild(errorMsg);

  // Validate on change
  select.addEventListener('change', () => {
    if (options.schema && options.schema[options.name]) {
      const error = validateField(select.value, options.schema[options.name]);
      if (error) {
        errorMsg.textContent = error;
        errorMsg.style.display = 'block';
        select.style.borderColor = 'red';
      } else {
        errorMsg.style.display = 'none';
        select.style.borderColor = '';
      }
    }
  });

  return {
    container,
    select,
    getValue: () => select.value,
  };
}
