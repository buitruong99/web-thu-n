export type ValidationRule = (value: any) => string | null;

export interface ValidationSchema {
    [key: string]: ValidationRule[];
}

// Validation rules - chỉ giữ những cái cần thiết
export const validators = {
    required: (message: string = 'Trường này là bắt buộc'): ValidationRule => {
        return (value: any) => {
            if (value === null || value === undefined || value === '') {
                return message;
            }
            if (typeof value === 'string' && value.trim() === '') {
                return message;
            }
            return null;
        };
    },

    email: (message: string = 'Email không hợp lệ'): ValidationRule => {
        return (value: any) => {
            if (!value) return null;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(value) ? null : message;
        };
    },

    minLength: (min: number, message?: string): ValidationRule => {
        return (value: any) => {
            if (!value) return null;
            const msg = message || `Tối thiểu ${min} ký tự`;
            return value.length >= min ? null : msg;
        };
    },

    maxLength: (max: number, message?: string): ValidationRule => {
        return (value: any) => {
            if (!value) return null;
            const msg = message || `Tối đa ${max} ký tự`;
            return value.length <= max ? null : msg;
        };
    },
};

// Validate single field
export function validateField(value: any, rules: ValidationRule[]): string | null {
    for (const rule of rules) {
        const error = rule(value);
        if (error) {
            return error;
        }
    }
    return null;
}

// Validate entire form
export function validateForm(
    formData: Record<string, any>,
    schema: ValidationSchema
): Record<string, string> {
    const errors: Record<string, string> = {};

    for (const [field, rules] of Object.entries(schema)) {
        const value = formData[field];
        const error = validateField(value, rules);
        if (error) {
            errors[field] = error;
        }
    }

    return errors;
}

// Check if form is valid
export function isFormValid(
    formData: Record<string, any>,
    schema: ValidationSchema
): boolean {
    const errors = validateForm(formData, schema);
    return Object.keys(errors).length === 0;
}
