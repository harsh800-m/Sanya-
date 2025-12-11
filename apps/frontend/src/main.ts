import { APP_NAME, APP_VERSION } from '@monorepo/shared';

const app = document.getElementById('app');
if (app) {
  app.innerHTML = `
    <h1>${APP_NAME}</h1>
    <p>Frontend v${APP_VERSION}</p>
  `;
}
