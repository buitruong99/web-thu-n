import { ValidationSchema, validateForm } from '@/utils/validation';

// Interface cho field instance - user tự tạo HTML, chỉ cần implement interface này
export interface FormFieldInstance {
    name: string;
    getValue: () => string;
    setError?: (error: string) => void; // Hiển thị lỗi
    clearError?: () => void; // Xóa lỗi
}

export interface FormOptions {
    fields: FormFieldInstance[]; // Nhận field instances đã tạo sẵn
    schema: ValidationSchema;
    onSubmit: (data: Record<string, string>) => Promise<void> | void;
    submitText?: string;
    className?: string;
    formElement?: HTMLFormElement; // Form element đã có sẵn (từ HTML)
    submitButton?: HTMLElement; // Có thể tự tạo button hoặc để form tạo
}

// Create form - chỉ xử lý logic, không tạo HTML
export function createForm(options: FormOptions): HTMLFormElement {
    // Sử dụng form element có sẵn hoặc tạo mới
    const form = options.formElement || document.createElement('form');
    if (!options.formElement) {
        form.className = options.className || 'form';
    }
    form.noValidate = true;

    // Store field instances
    const fieldInstances: Record<string, FormFieldInstance> = {};
    options.fields.forEach((field) => {
        fieldInstances[field.name] = field;
    });

    // Submit button - có thể tự tạo hoặc để form tạo
    let submitBtn: HTMLElement;
    if (options.submitButton) {
        submitBtn = options.submitButton;
        if (submitBtn instanceof HTMLButtonElement) {
            submitBtn.type = 'submit';
        }
    } else {
        const btn = document.createElement('button');
        btn.type = 'submit';
        btn.textContent = options.submitText || 'Submit';
        btn.className = 'btn btn--primary';
        submitBtn = btn;
        form.appendChild(submitBtn);
    }

    // Handle submit
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Clear all errors
        Object.values(fieldInstances).forEach((field) => {
            field.clearError?.();
        });

        // Get form data
        const formData: Record<string, string> = {};
        Object.keys(fieldInstances).forEach((name) => {
            formData[name] = fieldInstances[name].getValue();
        });

        // Validate
        const errors = validateForm(formData, options.schema);

        // Show errors
        Object.keys(errors).forEach((name) => {
            const field = fieldInstances[name];
            if (field && field.setError) {
                field.setError(errors[name]);
            }
        });

        if (Object.keys(errors).length > 0) {
            return;
        }

        // Disable button
        if (submitBtn instanceof HTMLButtonElement) {
            const originalText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.textContent = 'Đang xử lý...';

            try {
                await options.onSubmit(formData);
            } catch (error) {
                console.error('Error:', error);
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }
        } else {
            try {
                await options.onSubmit(formData);
            } catch (error) {
                console.error('Error:', error);
            }
        }
    });

    return form;
}

// Helper: Tạo field instance từ HTML element
export function createFieldFromElement(
    element: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
    errorElement?: HTMLElement
): FormFieldInstance {
    return {
        name: element.name || element.id || '',
        getValue: () => element.value,
        setError: errorElement
            ? (error: string) => {
                errorElement.textContent = error;
                errorElement.style.display = 'block';
                element.style.borderColor = 'red';
            }
            : undefined,
        clearError: errorElement
            ? () => {
                errorElement.style.display = 'none';
                element.style.borderColor = '';
            }
            : undefined,
    };
}
