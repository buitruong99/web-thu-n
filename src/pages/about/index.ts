import { html } from '@/utils/html';
import { createButton } from '@components/button';
import { navigateTo } from '@/routes';

// Render about page - return HTML element giống React
export default function renderAboutPage(): HTMLElement {
  const aboutPage = html(`
    <div class="about-page">
      <h1>About Page</h1>
      <p>This is the about page</p>
      <div id="button-container"></div>
    </div>
  `);

  // Setup button
  setTimeout(() => {
    const buttonContainer = aboutPage.querySelector('#button-container') as HTMLElement;
    if (buttonContainer) {
      const homeBtn = createButton({
        text: 'Go to Home',
        onClick: () => navigateTo('/'),
      });
      buttonContainer.appendChild(homeBtn);
    }
  }, 0);

  return aboutPage;
}
