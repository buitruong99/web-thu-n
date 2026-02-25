import { initApiService } from './api';
import { initToastService } from './toast';
import { initLoadingService } from './loading';

export function initServices(): void {
  initApiService();
  initToastService();
  initLoadingService();
}
