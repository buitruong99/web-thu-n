export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastOptions {
  duration?: number;
  position?: 'top' | 'bottom' | 'center';
}

// State
let toastContainer: HTMLElement | null = null;

// Initialize toast service
export function initToastService(): void {
  createToastContainer();
}

// Create container for toasts
function createToastContainer(): void {
  toastContainer = document.createElement('div');
  toastContainer.className = 'toast-container';
  toastContainer.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 10000;
    display: flex;
    flex-direction: column;
    gap: 10px;
  `;
  document.body.appendChild(toastContainer);
}

// Get background color by type
function getBackgroundColor(type: ToastType): string {
  const colors = {
    success: '#52c41a',
    error: '#ff4d4f',
    warning: '#faad14',
    info: '#1890ff',
  };
  return colors[type];
}

// Show toast message
function showToast(message: string, type: ToastType, options: ToastOptions = {}): void {
  if (!toastContainer) {
    initToastService();
  }

  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.textContent = message;
  toast.style.cssText = `
    padding: 12px 20px;
    border-radius: 4px;
    background-color: ${getBackgroundColor(type)};
    color: white;
    box-shadow: 0 2px 8px rgba(0,0,0,0.15);
    animation: slideIn 0.3s ease;
  `;

  if (toastContainer) {
    toastContainer.appendChild(toast);
  }

  const duration = options.duration || 3000;
  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, duration);
}

// Public toast functions
export function showSuccessToast(message: string, options?: ToastOptions): void {
  showToast(message, 'success', options);
}

export function showErrorToast(message: string, options?: ToastOptions): void {
  showToast(message, 'error', options);
}

export function showWarningToast(message: string, options?: ToastOptions): void {
  showToast(message, 'warning', options);
}

export function showInfoToast(message: string, options?: ToastOptions): void {
  showToast(message, 'info', options);
}

// Legacy getToastService for backward compatibility
export function getToastService() {
  return {
    success: showSuccessToast,
    error: showErrorToast,
    warning: showWarningToast,
    info: showInfoToast,
  };
}
