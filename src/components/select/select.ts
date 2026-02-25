export interface SelectOption {
    value: string;
    label: string;
    disabled?: boolean;
}

export interface SelectOptions {
    options: SelectOption[];
    value?: string | string[]; // string for single, string[] for multiple
    multiple?: boolean;
    placeholder?: string;
    className?: string;
    id?: string;
    name?: string;
    required?: boolean;
    disabled?: boolean;
    onChange?: (value: string | string[]) => void;
}

// Create select element - có thể chọn 1 hoặc nhiều
export function createSelect(options: SelectOptions): HTMLSelectElement {
    const select = document.createElement('select');

    select.className = options.className || 'select';
    select.multiple = options.multiple || false;
    select.required = options.required || false;
    select.disabled = options.disabled || false;

    if (options.id) select.id = options.id;
    if (options.name) select.name = options.name;

    // Add placeholder option (chỉ cho single select)
    if (!options.multiple && options.placeholder) {
        const placeholderOption = document.createElement('option');
        placeholderOption.value = '';
        placeholderOption.textContent = options.placeholder;
        placeholderOption.disabled = true;
        placeholderOption.selected = true;
        select.appendChild(placeholderOption);
    }

    // Add options
    options.options.forEach((opt) => {
        const option = document.createElement('option');
        option.value = opt.value;
        option.textContent = opt.label;
        option.disabled = opt.disabled || false;
        select.appendChild(option);
    });

    // Set value(s)
    if (options.multiple && Array.isArray(options.value)) {
        // Multiple select
        Array.from(select.options).forEach((option) => {
            option.selected = options.value?.includes(option.value) || false;
        });
    } else if (!options.multiple && typeof options.value === 'string') {
        // Single select
        select.value = options.value;
    }

    // Handle change
    if (options.onChange) {
        select.addEventListener('change', () => {
            if (options.multiple) {
                const selectedValues = Array.from(select.selectedOptions).map(
                    (option) => option.value
                );
                options.onChange?.(selectedValues);
            } else {
                options.onChange?.(select.value);
            }
        });
    }

    return select;
}

// Helper: Get selected values from multiple select
export function getSelectValues(select: HTMLSelectElement): string[] {
    return Array.from(select.selectedOptions).map((option) => option.value);
}

// Helper: Get selected value from single select
export function getSelectValue(select: HTMLSelectElement): string {
    return select.value;
}

// const select1 = document.createElement('select');

// select1.name = 'name';
// select1.classList = 'class-name';
// select1.id = 'id';
// select1.required = true;
// select1.disabled = false;



//  const options: SelectOption[] = [];
//  options.forEach((item) => {
//     const option = document.createElement('option');
//     option.value =item.value;
//     option.label = item.label;
//     option.disabled = item.disabled || false;
//     select1.appendChild(option);
// })

// if(multiple) {
//     options.forEach((item) => {
//         option.selected = value.includes(item.value); //[]
//     } else{

//         select1.value = value; //''
//     });
// }

// select1.addEventListener('change', (value: string) => {
//     multiple ? (
//        const value = select1.selectedOptions.map((item) => {
//             return item.value;
//         });

//         onchange(value);
//     } else {
//         const value = select1.value;
//         onchange(value);
//     }
// });

// return select1;