# Contributing Guide

Thank you for your interest in contributing to the Sanya Birthday App!

## Development Setup

1. **Fork and clone the repository**
   ```bash
   git clone https://github.com/your-username/sanya-birthday-app.git
   cd sanya-birthday-app
   ```

2. **Run setup script**
   ```bash
   ./scripts/setup.sh
   ```

3. **Start development environment**
   ```bash
   ./scripts/dev.sh
   ```

## Project Structure

```
.
├── frontend/          # Next.js application
│   ├── app/          # App router pages
│   ├── components/   # React components
│   ├── lib/          # Utilities
│   └── test/         # Tests
├── backend/          # NestJS API
│   ├── src/          # Source code
│   ├── prisma/       # Database schema
│   └── test/         # Tests
├── config/           # Shared configuration
└── scripts/          # Utility scripts
```

## Code Style

### TypeScript

- Use TypeScript strict mode
- Avoid `any` types when possible
- Use meaningful variable names
- Add JSDoc comments for complex functions

### React/Next.js

- Use functional components
- Prefer hooks over class components
- Keep components small and focused
- Use Tailwind classes for styling

### NestJS

- Follow NestJS conventions
- Use dependency injection
- Add validation to DTOs
- Handle errors properly

## Testing

### Frontend Tests

```bash
cd frontend

# Unit tests
npm test

# E2E tests
npm run test:e2e

# Coverage
npm run test:cov
```

### Backend Tests

```bash
cd backend

# Unit tests
npm test

# E2E tests
npm run test:e2e
```

## Commit Messages

Follow conventional commits:

```
feat: add new sunflower animation
fix: resolve video player on mobile
docs: update deployment guide
style: format code with prettier
test: add tests for wishes component
refactor: simplify media upload logic
```

## Pull Request Process

1. Create a feature branch
   ```bash
   git checkout -b feat/your-feature-name
   ```

2. Make your changes

3. Run tests and linting
   ```bash
   npm run lint
   npm run type-check
   npm test
   ```

4. Commit your changes

5. Push to your fork
   ```bash
   git push origin feat/your-feature-name
   ```

6. Open a Pull Request

## Areas for Contribution

- 🎨 **Design**: Improve UI/UX, add animations
- 🐛 **Bug fixes**: Fix issues, improve error handling
- 📝 **Documentation**: Improve guides, add examples
- ✨ **Features**: Add new capabilities
- 🧪 **Tests**: Increase test coverage
- ♿ **Accessibility**: Improve WCAG compliance
- 🌍 **Internationalization**: Add language support

## Questions?

Open an issue or reach out via the repository discussions.

Thank you for contributing! 💛
