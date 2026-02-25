import { getUser, subscribeAuth } from '@/context/app.context';
import { createButton } from '@components/button';
import { navigateTo } from '@/routes';

export default function renderUserProfilePage(): void {
  const app = document.getElementById('app');
  if (!app) return;

  const user = getUser();

  app.innerHTML = `
    <div class="user-profile-page">
      <h1>Thông Tin Người Dùng</h1>
      <div class="profile-card">
        <p><strong>ID:</strong> ${user?.id || 'N/A'}</p>
        <p><strong>Username:</strong> ${user?.username || 'N/A'}</p>
        <p><strong>Email:</strong> ${user?.email || 'N/A'}</p>
      </div>
      <div id="button-container"></div>
    </div>
  `;

  const container = document.getElementById('button-container');
  if (!container) return;

  const backBtn = createButton({
    text: 'Về Trang Chủ',
    onClick: () => navigateTo('/'),
  });
  container.appendChild(backBtn);

  // Subscribe to auth changes - nếu user logout ở trang khác, tự động update
  subscribeAuth((state) => {
    if (!state.isAuthenticated) {
      navigateTo('/login');
    } else {
      // Re-render với user mới nếu có thay đổi
      const updatedUser = state.user;
      const profileCard = document.querySelector('.profile-card');
      if (profileCard && updatedUser) {
        profileCard.innerHTML = `
          <p><strong>ID:</strong> ${updatedUser.id}</p>
          <p><strong>Username:</strong> ${updatedUser.username}</p>
          <p><strong>Email:</strong> ${updatedUser.email}</p>
        `;
      }
    }
  });
}
