export interface TextareaOptions {
  placeholder?: string;
  value?: string;
  rows?: number;
  cols?: number;
  className?: string;
  id?: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  maxLength?: number;
  onInput?: (value: string) => void;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  onFocus?: () => void;
}

// Create textarea element - dùng riêng biệt
export function createTextarea(options: TextareaOptions = {}): HTMLTextAreaElement {
  const textarea = document.createElement('textarea');
  
  textarea.placeholder = options.placeholder || '';
  textarea.value = options.value || '';
  textarea.className = options.className || 'textarea';
  textarea.rows = options.rows || 4;
  textarea.required = options.required || false;
  textarea.disabled = options.disabled || false;
  textarea.readOnly = options.readonly || false;
  
  if (options.cols) textarea.cols = options.cols;
  if (options.id) textarea.id = options.id;
  if (options.name) textarea.name = options.name;
  if (options.maxLength) textarea.maxLength = options.maxLength;

  // Events
  if (options.onInput) {
    textarea.addEventListener('input', (e) => {
      const target = e.target as HTMLTextAreaElement;
      options.onInput?.(target.value);
    });
  }

  if (options.onChange) {
    textarea.addEventListener('change', (e) => {
      const target = e.target as HTMLTextAreaElement;
      options.onChange?.(target.value);
    });
  }

  if (options.onBlur) {
    textarea.addEventListener('blur', (e) => {
      const target = e.target as HTMLTextAreaElement;
      options.onBlur?.(target.value);
    });
  }

  if (options.onFocus) {
    textarea.addEventListener('focus', () => {
      options.onFocus?.();
    });
  }

  return textarea;
}
