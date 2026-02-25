// Helper để load HTML file và render - giống React Component

// Load HTML file
export async function loadHTML(url: string): Promise<HTMLElement> {
    const response = await fetch(url);
    const htmlString = await response.text();
    return parseHTML(htmlString);
}

// Parse HTML string thành DOM element
export function parseHTML(htmlString: string): HTMLElement {
    const container = document.createElement('div');
    container.innerHTML = htmlString.trim();
    return container.firstElementChild as HTMLElement;
}

// Alias cho parseHTML
export function html(htmlString: string): HTMLElement {
    return parseHTML(htmlString);
}

// Render và append vào element
export function render(element: HTMLElement, htmlString: string): void {
    element.innerHTML = htmlString;
}

// Template engine - render với data (giống React)
export interface TemplateData {
    [key: string]: string | number | boolean | undefined;
}

// Render template với data (giống React props)
// Thay thế {{variable}} trong template bằng giá trị từ data
export function renderTemplate(template: string, data: TemplateData = {}): string {
    let result = template;

    // Thay thế {{variable}} với giá trị từ data
    // Ví dụ: {{username}} → data.username
    for (const key in data) {
        if (Object.prototype.hasOwnProperty.call(data, key)) {
            const value = data[key];
            if (value !== undefined) {
                // Thay thế {{key}} bằng giá trị
                const regex = new RegExp(`\\{\\{${key}\\}\\}`, 'g');
                result = result.replace(regex, String(value));
            }
        }
    }

    return result;
}

// Component helper - giống React Component
// Tạo component từ HTML template và props
export function createComponent(
    template: string,
    props: TemplateData = {}
): HTMLElement {
    // Render template với props
    const htmlString = renderTemplate(template, props);

    // Parse thành HTMLElement
    return html(htmlString);
}

// Component helper với async load template
export async function createComponentAsync(
    templateUrl: string,
    props: TemplateData = {}
): Promise<HTMLElement> {
    const response = await fetch(templateUrl);
    const template = await response.text();
    return createComponent(template, props);
}
