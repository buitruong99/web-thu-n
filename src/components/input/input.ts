export interface InputOptions {
    type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';
    placeholder?: string;
    value?: string;
    className?: string;
    id?: string;
    name?: string;
    required?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    onInput?: (value: string) => void;
    onChange?: (value: string) => void;
    onBlur?: (value: string) => void;
    onFocus?: () => void;
}

// Create input element - dùng riêng biệt
export function createInput(options: InputOptions = {}): HTMLInputElement {
    const input = document.createElement('input');

    input.type = options.type || 'text';
    input.placeholder = options.placeholder || '';
    input.value = options.value || '';
    input.className = options.className || 'input';
    input.required = options.required || false;
    input.disabled = options.disabled || false;
    input.readOnly = options.readonly || false;

    if (options.id) input.id = options.id;
    if (options.name) input.name = options.name;

    // Events
    if (options.onInput) {
        input.addEventListener('input', (e) => {
            const target = e.target as HTMLInputElement;
            options.onInput?.(target.value);
        });
    }

    if (options.onChange) {
        input.addEventListener('change', (e) => {
            const target = e.target as HTMLInputElement;
            options.onChange?.(target.value);
        });
    }

    if (options.onBlur) {
        input.addEventListener('blur', (e) => {
            const target = e.target as HTMLInputElement;
            options.onBlur?.(target.value);
        });
    }

    if (options.onFocus) {
        input.addEventListener('focus', () => {
            options.onFocus?.();
        });
    }

    return input;
}
