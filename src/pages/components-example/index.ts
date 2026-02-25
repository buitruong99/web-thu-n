import { createButton } from '@components/button';
import { createInput } from '@components/input';
import { createSelect, getSelectValues } from '@components/select';
import { createTextarea } from '@components/textarea';
import { showSuccessToast } from '@/services/toast';

export default function renderComponentsExamplePage(): void {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    <div class="components-example">
      <h1>Components Example</h1>
      
      <div class="section">
        <h2>Input</h2>
        <div id="input-container"></div>
      </div>

      <div class="section">
        <h2>Select (Single)</h2>
        <div id="select-single-container"></div>
      </div>

      <div class="section">
        <h2>Select (Multiple)</h2>
        <div id="select-multiple-container"></div>
      </div>

      <div class="section">
        <h2>Textarea</h2>
        <div id="textarea-container"></div>
      </div>

      <div class="section">
        <h2>Button</h2>
        <div id="button-container"></div>
      </div>
    </div>
  `;

  // Input example
  const inputContainer = document.getElementById('input-container');
  if (inputContainer) {
    const input = createInput({
      type: 'text',
      placeholder: 'Nhập tên của bạn',
      className: 'input',
      onInput: (value) => {
        console.log('Input value:', value);
      },
    });
    inputContainer.appendChild(input);
  }

  // Select single example
  const selectSingleContainer = document.getElementById('select-single-container');
  if (selectSingleContainer) {
    const select = createSelect({
      options: [
        { value: '', label: '-- Chọn quốc gia --' },
        { value: 'vn', label: 'Việt Nam' },
        { value: 'us', label: 'United States' },
        { value: 'uk', label: 'United Kingdom' },
      ],
      placeholder: '-- Chọn quốc gia --',
      className: 'select',
      onChange: (value) => {
        console.log('Selected:', value);
        showSuccessToast(`Đã chọn: ${value}`);
      },
    });
    selectSingleContainer.appendChild(select);
  }

  // Select multiple example
  const selectMultipleContainer = document.getElementById('select-multiple-container');
  if (selectMultipleContainer) {
    const selectMultiple = createSelect({
      options: [
        { value: 'js', label: 'JavaScript' },
        { value: 'ts', label: 'TypeScript' },
        { value: 'react', label: 'React' },
        { value: 'vue', label: 'Vue' },
        { value: 'angular', label: 'Angular' },
      ],
      multiple: true,
      className: 'select',
      onChange: (values) => {
        console.log('Selected values:', values);
        showSuccessToast(`Đã chọn: ${(values as string[]).join(', ')}`);
      },
    });
    selectMultiple.style.height = '120px';
    selectMultipleContainer.appendChild(selectMultiple);

    // Button to get selected values
    const getValuesBtn = createButton({
      text: 'Lấy giá trị đã chọn',
      onClick: () => {
        const values = getSelectValues(selectMultiple);
        showSuccessToast(`Các giá trị: ${values.join(', ')}`);
      },
    });
    selectMultipleContainer.appendChild(getValuesBtn);
  }

  // Textarea example
  const textareaContainer = document.getElementById('textarea-container');
  if (textareaContainer) {
    const textarea = createTextarea({
      placeholder: 'Nhập mô tả...',
      rows: 5,
      className: 'textarea',
      onInput: (value) => {
        console.log('Textarea value:', value);
      },
    });
    textareaContainer.appendChild(textarea);
  }

  // Button example
  const buttonContainer = document.getElementById('button-container');
  if (buttonContainer) {
    const button = createButton({
      text: 'Click Me',
      className: 'btn btn--primary',
      onClick: () => {
        showSuccessToast('Button clicked!');
      },
    });
    buttonContainer.appendChild(button);
  }
}
