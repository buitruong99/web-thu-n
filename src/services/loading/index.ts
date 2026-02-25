// State
let loadingOverlay: HTMLElement | null = null;

// Initialize loading service
export function initLoadingService(): void {
  // Nothing to initialize
}

// Create loading overlay
function createLoadingOverlay(): HTMLElement {
  const overlay = document.createElement('div');
  overlay.className = 'loading-overlay';
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
  `;

  const spinner = document.createElement('div');
  spinner.className = 'loading-spinner';
  spinner.style.cssText = `
    width: 40px;
    height: 40px;
    border: 4px solid rgba(255, 255, 255, 0.3);
    border-top-color: white;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  `;

  overlay.appendChild(spinner);
  return overlay;
}

// Show loading overlay
export function showLoading(): void {
  if (loadingOverlay) return;

  loadingOverlay = createLoadingOverlay();
  document.body.appendChild(loadingOverlay);

  // Add spin animation if not exists
  if (!document.getElementById('loading-styles')) {
    const style = document.createElement('style');
    style.id = 'loading-styles';
    style.textContent = `
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(style);
  }
}

// Hide loading overlay
export function hideLoading(): void {
  if (loadingOverlay) {
    loadingOverlay.remove();
    loadingOverlay = null;
  }
}

// Legacy getLoadingService for backward compatibility
export function getLoadingService() {
  return {
    show: showLoading,
    hide: hideLoading,
  };
}
