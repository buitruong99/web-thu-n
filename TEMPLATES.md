# 📋 Templates - Copy & Paste

Các template mẫu để bạn copy và sử dụng ngay khi làm bài test.

## 1. Template Page Mới

```typescript
// src/pages/[page-name]/index.ts
export default function render[PageName]Page(): void {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    <div class="[page-name]-page">
      <h1>Tiêu đề</h1>
      <!-- Nội dung page -->
    </div>
  `;

  // Setup event listeners
  setupEventListeners();
}

function setupEventListeners(): void {
  // Thêm event listeners ở đây
}
```

## 2. Template Component Mới

```typescript
// src/components/[component-name]/[component-name].ts
export interface [ComponentName]Options {
  // Định nghĩa options
}

export class [ComponentName] {
  private element: HTMLElement;

  constructor(options: [ComponentName]Options) {
    this.element = document.createElement('div');
    this.element.className = '[component-name]';
    // Setup component
  }

  public render(): HTMLElement {
    return this.element;
  }
}

// src/components/[component-name]/index.ts
export { [ComponentName] } from './[component-name]';
export type { [ComponentName]Options } from './[component-name]';
```

## 3. Template API Call

```typescript
// src/api/[module]/[action]-[resource].api.ts
import { getApiService } from '@/services/api';

export interface [Resource]Request {
  // Request data
}

export interface [Resource]Response {
  // Response data
}

export async function [action][Resource]Api(
  data?: [Resource]Request
): Promise<[Resource]Response> {
  const api = getApiService();
  const response = await api.get<[Resource]Response>('/endpoint');
  // hoặc
  // const response = await api.post<[Resource]Response>('/endpoint', data);
  return response.data;
}
```

## 4. Template Form với Validation

```typescript
import { validateEmail, validateRequired } from '@/utils';
import { getToastService } from '@/services/toast';

function handleFormSubmit(e: Event): void {
  e.preventDefault();

  const formData = new FormData(e.target as HTMLFormElement);
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  // Validate
  if (!validateRequired(email)) {
    getToastService().error('Vui lòng nhập email');
    return;
  }

  if (!validateEmail(email)) {
    getToastService().error('Email không hợp lệ');
    return;
  }

  if (!validateRequired(password)) {
    getToastService().error('Vui lòng nhập mật khẩu');
    return;
  }

  // Submit
  submitForm({ email, password });
}

async function submitForm(data: { email: string; password: string }): Promise<void> {
  try {
    // Call API
    // await loginApi(data);
    getToastService().success('Thành công!');
  } catch (error) {
    getToastService().error('Có lỗi xảy ra');
  }
}
```

## 5. Template Call API với Loading

```typescript
import { getApiService } from '@/services/api';
import { getLoadingService } from '@/services/loading';
import { getToastService } from '@/services/toast';

async function fetchData(): Promise<void> {
  try {
    getLoadingService().show();
    
    const api = getApiService();
    const response = await api.get('/data');
    
    console.log('Data:', response.data);
    getToastService().success('Tải dữ liệu thành công');
  } catch (error) {
    console.error('Error:', error);
    getToastService().error('Không thể tải dữ liệu');
  } finally {
    getLoadingService().hide();
  }
}
```

## 6. Template Timer/Countdown

```typescript
class Timer {
  private duration: number; // seconds
  private remaining: number;
  private intervalId: number | null = null;
  private onTick?: (remaining: number) => void;
  private onComplete?: () => void;

  constructor(duration: number, callbacks?: {
    onTick?: (remaining: number) => void;
    onComplete?: () => void;
  }) {
    this.duration = duration;
    this.remaining = duration;
    this.onTick = callbacks?.onTick;
    this.onComplete = callbacks?.onComplete;
  }

  public start(): void {
    this.intervalId = window.setInterval(() => {
      this.remaining--;
      
      if (this.onTick) {
        this.onTick(this.remaining);
      }

      if (this.remaining <= 0) {
        this.stop();
        if (this.onComplete) {
          this.onComplete();
        }
      }
    }, 1000);
  }

  public stop(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  public reset(): void {
    this.stop();
    this.remaining = this.duration;
  }

  public getRemaining(): number {
    return this.remaining;
  }

  public formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
}

// Sử dụng
const timer = new Timer(1800, { // 30 phút
  onTick: (remaining) => {
    const timeDisplay = document.getElementById('timer');
    if (timeDisplay) {
      timeDisplay.textContent = timer.formatTime(remaining);
    }
  },
  onComplete: () => {
    getToastService().warning('Hết thời gian!');
    // Auto submit
  },
});

timer.start();
```

## 7. Template LocalStorage Service

```typescript
// src/services/storage/index.ts
class StorageService {
  public set(key: string, value: any): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }

  public get<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return null;
    }
  }

  public remove(key: string): void {
    localStorage.removeItem(key);
  }

  public clear(): void {
    localStorage.clear();
  }
}

let storageServiceInstance: StorageService | null = null;

export function initStorageService(): void {
  storageServiceInstance = new StorageService();
}

export function getStorageService(): StorageService {
  if (!storageServiceInstance) {
    throw new Error('StorageService not initialized');
  }
  return storageServiceInstance;
}

// Sử dụng
import { getStorageService } from '@/services/storage';

// Save
getStorageService().set('user', { id: 1, name: 'John' });

// Get
const user = getStorageService().get<{ id: number; name: string }>('user');
```

## 8. Template Modal Component

```typescript
// src/components/modal/modal.ts
export interface ModalOptions {
  title: string;
  content: string | HTMLElement;
  onClose?: () => void;
  showCloseButton?: boolean;
}

export class Modal {
  private overlay: HTMLElement;
  private modal: HTMLElement;
  private onClose?: () => void;

  constructor(options: ModalOptions) {
    this.onClose = options.onClose;

    // Create overlay
    this.overlay = document.createElement('div');
    this.overlay.className = 'modal-overlay';
    this.overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 10000;
    `;

    // Create modal
    this.modal = document.createElement('div');
    this.modal.className = 'modal';
    this.modal.style.cssText = `
      background: white;
      padding: 2rem;
      border-radius: 8px;
      max-width: 500px;
      width: 90%;
      max-height: 90vh;
      overflow-y: auto;
    `;

    // Title
    const title = document.createElement('h2');
    title.textContent = options.title;
    this.modal.appendChild(title);

    // Close button
    if (options.showCloseButton !== false) {
      const closeBtn = document.createElement('button');
      closeBtn.textContent = '×';
      closeBtn.className = 'modal-close';
      closeBtn.style.cssText = `
        position: absolute;
        top: 10px;
        right: 10px;
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
      `;
      closeBtn.addEventListener('click', () => this.close());
      this.modal.appendChild(closeBtn);
    }

    // Content
    if (typeof options.content === 'string') {
      this.modal.innerHTML += options.content;
    } else {
      this.modal.appendChild(options.content);
    }

    this.overlay.appendChild(this.modal);

    // Close on overlay click
    this.overlay.addEventListener('click', (e) => {
      if (e.target === this.overlay) {
        this.close();
      }
    });
  }

  public show(): void {
    document.body.appendChild(this.overlay);
  }

  public close(): void {
    this.overlay.remove();
    if (this.onClose) {
      this.onClose();
    }
  }
}
```

## 9. Template Table Component

```typescript
// src/components/table/table.ts
export interface TableColumn {
  key: string;
  label: string;
  render?: (value: any, row: any) => string | HTMLElement;
}

export interface TableOptions {
  columns: TableColumn[];
  data: any[];
  className?: string;
}

export class Table {
  private element: HTMLTableElement;

  constructor(options: TableOptions) {
    this.element = document.createElement('table');
    this.element.className = options.className || 'table';

    // Create header
    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    options.columns.forEach((col) => {
      const th = document.createElement('th');
      th.textContent = col.label;
      headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    this.element.appendChild(thead);

    // Create body
    const tbody = document.createElement('tbody');
    options.data.forEach((row) => {
      const tr = document.createElement('tr');
      options.columns.forEach((col) => {
        const td = document.createElement('td');
        const value = row[col.key];
        
        if (col.render) {
          const rendered = col.render(value, row);
          if (typeof rendered === 'string') {
            td.innerHTML = rendered;
          } else {
            td.appendChild(rendered);
          }
        } else {
          td.textContent = value || '';
        }
        
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    this.element.appendChild(tbody);
  }

  public render(): HTMLTableElement {
    return this.element;
  }
}

// Sử dụng
const table = new Table({
  columns: [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Tên' },
    { 
      key: 'status', 
      label: 'Trạng thái',
      render: (value) => `<span class="badge">${value}</span>`
    },
  ],
  data: [
    { id: 1, name: 'User 1', status: 'Active' },
    { id: 2, name: 'User 2', status: 'Inactive' },
  ],
});

document.getElementById('container')?.appendChild(table.render());
```

## 10. Template Pagination

```typescript
// src/components/pagination/pagination.ts
export interface PaginationOptions {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export class Pagination {
  private element: HTMLElement;
  private currentPage: number;
  private totalPages: number;
  private onPageChange: (page: number) => void;

  constructor(options: PaginationOptions) {
    this.currentPage = options.currentPage;
    this.totalPages = options.totalPages;
    this.onPageChange = options.onPageChange;

    this.element = document.createElement('div');
    this.element.className = 'pagination';
    this.render();
  }

  private render(): void {
    this.element.innerHTML = '';

    // Previous button
    const prevBtn = document.createElement('button');
    prevBtn.textContent = '←';
    prevBtn.disabled = this.currentPage === 1;
    prevBtn.addEventListener('click', () => {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.onPageChange(this.currentPage);
        this.render();
      }
    });
    this.element.appendChild(prevBtn);

    // Page numbers
    for (let i = 1; i <= this.totalPages; i++) {
      const pageBtn = document.createElement('button');
      pageBtn.textContent = String(i);
      pageBtn.className = i === this.currentPage ? 'active' : '';
      pageBtn.addEventListener('click', () => {
        this.currentPage = i;
        this.onPageChange(this.currentPage);
        this.render();
      });
      this.element.appendChild(pageBtn);
    }

    // Next button
    const nextBtn = document.createElement('button');
    nextBtn.textContent = '→';
    nextBtn.disabled = this.currentPage === this.totalPages;
    nextBtn.addEventListener('click', () => {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        this.onPageChange(this.currentPage);
        this.render();
      }
    });
    this.element.appendChild(nextBtn);
  }

  public render(): HTMLElement {
    return this.element;
  }
}
```

## Quick Copy Checklist

Khi tạo file mới, nhớ:

1. ✅ Tạo file trong đúng thư mục
2. ✅ Export từ `index.ts` của thư mục
3. ✅ Thêm route nếu là page mới
4. ✅ Import vào `main.scss` nếu có style mới
5. ✅ Sử dụng path aliases (`@/`, `@components/`, etc.)
6. ✅ Định nghĩa TypeScript types/interfaces
7. ✅ Test trong browser sau khi tạo
