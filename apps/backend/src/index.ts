const APP_NAME = 'Monorepo';
const APP_VERSION = '1.0.0';

const port = process.env['BACKEND_PORT'] ?? '3001';
const nodeEnv = process.env['NODE_ENV'] ?? 'development';

const logMessage = `${nodeEnv === 'development' ? 'Development' : 'Production'} mode`;

console.log(`${APP_NAME} Backend v${APP_VERSION}`);
console.log(`Environment: ${nodeEnv}`);
console.log(`Server would listen on port ${port}`);
console.log(logMessage);
