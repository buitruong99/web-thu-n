export interface ButtonOptions {
  text: string;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  id?: string;
  disabled?: boolean;
  onClick?: () => void;
}

// Create button element - dùng riêng biệt
export function createButton(options: ButtonOptions): HTMLButtonElement {
  const button = document.createElement('button');

  button.textContent = options.text;
  button.type = options.type || 'button';
  button.className = options.className || 'btn btn--primary';
  button.disabled = options.disabled || false;

  if (options.id) button.id = options.id;

  if (options.onClick) {
    button.addEventListener('click', options.onClick);
  }

  return button;
}
