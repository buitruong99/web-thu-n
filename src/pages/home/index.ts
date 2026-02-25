import { createButton } from '@components/button';
import { navigateTo } from '@/routes';
import { isAuthenticated, clearAuth, subscribeAuth } from '@/context/app.context';
import { createComponent, TemplateData } from '@/utils/html';
import homeHTML from './home.html?raw';
import { getTestContext, setTestContext, subscribeTestContext } from '@/context';
import { TestState } from '@/types';
import { navigateToNew } from '@/routes/test';

// Home Page Component - giống React
// Home Page Component - giống React
export default function renderHomePage(): HTMLElement {
  // Nếu chưa đăng nhập, redirect về login
  if (!isAuthenticated()) {
    navigateTo('/login');
    return document.createElement('div');
  }

  // Wrapper container (stable DOM element)
  const container = document.createElement('div');
  container.className = 'home-page-container';

  // Hàm render nội dung
  const render = (val: unknown) => {
    const userState = val as TestState;
    
    // 1. Calculate Props
    const props: TemplateData = {
      username: userState?.username || 'Guest',
      email: userState?.email || '',
    };

    // 2. Create Component HTML
    const homePageContent = createComponent(homeHTML, props);

    // 3. Update DOM (Re-render)
    container.innerHTML = '';
    container.appendChild(homePageContent);

    // 4. Setup listeners again (vì DOM cũ đã bị xóa)
    // Lưu ý: Cần cẩn thận với memory leak nếu setupAuthListener trả về unsubscribe nhưng không được gọi
    setupHomeActions(homePageContent);
    setupAuthListener(homePageContent);
  };

  // Initial Render
  const initialData = getTestContext('user');
  render(initialData);

  // Subscribe changes -> Re-render entire component
  subscribeTestContext('user', (value) => {
    console.log('🔄 Re-rendering Home Page...', value);
    render(value);
  });

  return container;
}

// Setup actions
function setupHomeActions(homePage: HTMLElement): void {
  const actionsContainer = homePage.querySelector('#home-actions') as HTMLElement;
  if (!actionsContainer) return;

   setTestContext('cardList', Array.from({length: 10}, (_, index) => index + 1).map((item) => ({
    id: item,
    title: `Card ${item}`,
    content: `Content ${item}`,
   })));

   const cardListContainer = homePage.querySelector('.home-page__card-grid-v1') as HTMLElement;
  const cardList = getTestContext('cardList');

  (cardList as {id: number, title: string, content: string}[]).forEach((item) => {
      const card = createComponent(`<div class="home-page__card-grid-v1__item">
        <div class="home-page__card-grid-v1__item__header">
        <h3 class="card__title">${item.title}</h3>
      </div>
      <div class="home-page__card-grid-v1__item__content">
        <p class="card__text">${item.content}</p>
      </div>
      </div>`, {
        title: item.title,
      content: item.content,
    });

    cardListContainer.appendChild(card);
  });

  const blockListContainer = homePage.querySelector('.home-page__block-v1') as HTMLElement;
  const block = createComponent(`<div class="home-page__block-v1__item">
    <div class="home-page__block-v1__item__header">
      <h3 class="home-page__block-v1__item__title">${1}</h3>
    </div>
    <div class="home-page__block-v1__item__content">
      <p class="home-page__block-v1__item__text">${2}</p>
    </div>
  </div>`, {
   
  }); 
  blockListContainer.appendChild(block);
  // Button navigate to about
  const aboutBtn = createButton({
    text: 'Về Trang Giới Thiệu',
    onClick: () => navigateTo('/about'),
    className: 'btn btn--primary',
  });
  actionsContainer.appendChild(aboutBtn);

  // Button navigate to form example
  const formBtn = createButton({
    text: 'Ví Dụ Form',
    onClick: () => navigateTo('/form-example'),
    className: 'btn btn--secondary',
  });
  actionsContainer.appendChild(formBtn);

  // Button logout
  const logoutBtn = createButton({
    text: 'Đăng Xuất',
    onClick: handleLogout,
    className: 'btn btn--danger',
  });
  actionsContainer.appendChild(logoutBtn);

  //test
  const testBtn = createButton({
    text: 'Test',
    onClick: () => {
      setTestContext('user', {
        username: 'test112',
        email: 'test',
        name: 'test',
      });
    },
    className: 'btn btn--primary',
  });
  actionsContainer.appendChild(testBtn);
  
}

// Handle logout
function handleLogout(): void {
  // Clear localStorage
  localStorage.removeItem('token');
  localStorage.removeItem('user');

  // Clear context
  clearAuth();

  // Navigate to login
  navigateTo('/login');
}

// Setup auth listener
function setupAuthListener(homePage: HTMLElement): void {
  // Demo: Lắng nghe thay đổi từ Context
  // Ví dụ: Logout từ tab khác, hoặc update profile
  // Subscribe trả về hàm unsubscribe
  subscribeAuth((state) => {
    console.log('🔄 Home Page nhận được update từ Context:', state);

    // 1. Tự động redirect nếu hết phiên đăng nhập (isAuthenticated = false)
    if (!state.isAuthenticated) {
      navigateToNew('/login');
      return;
    }

    // 2. Tự động cập nhật UI text (Realtime)
    if (state.user) {
      const title = homePage.querySelector('h1');
      if (title) {
        title.innerHTML = `Hello, ${state.user.username}! 👋 <small>(Updated)</small>`;
      }
      
      const emailDisplay = homePage.querySelector('p strong');
      if (emailDisplay) {
        emailDisplay.textContent = state.user.email;
      }
    }
  });

  // Note: Trong thực tế nên lưu `unsubscribe` để gọi khi unmount component
}
