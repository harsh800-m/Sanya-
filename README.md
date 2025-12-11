# Monorepo

A pnpm-based TypeScript monorepo with shared configuration, tooling, and type safety.

## Project Structure

```
.
├── apps/
│   ├── frontend/          # Frontend application (Vite + TypeScript)
│   └── backend/           # Backend application (Node.js + TypeScript)
├── packages/
│   └── shared/            # Shared utilities, types, and interfaces
├── package.json           # Root workspace configuration
├── pnpm-workspace.yaml    # pnpm monorepo definition
├── tsconfig.json          # Root TypeScript configuration (strict mode)
├── .eslintrc.json         # ESLint configuration
├── .prettierrc.json       # Prettier configuration
├── .editorconfig          # Editor configuration
├── .nvmrc                 # Node version specification
└── README.md              # This file
```

## Tech Stack

- **Package Manager**: pnpm 8.0.0+
- **Runtime**: Node.js 18.17.0+
- **Language**: TypeScript 5.0+
  - Strict mode enabled globally
  - Source maps and declaration files generated
- **Linting**: ESLint 8.0+
  - @typescript-eslint for type-aware rules
  - Prettier integration for formatting conflicts
- **Formatting**: Prettier 3.0+
- **Git Hooks**: Husky + lint-staged
  - Automatic linting and formatting on commit
- **Frontend Framework**: Vite 5.0+ (configured in apps/frontend)
- **Backend Framework**: Extensible Node.js setup

## Quick Start

### Prerequisites

- Node.js 18.17.0 or higher
- pnpm 8.0.0 or higher (optional, npm can also be used)

Install pnpm if you don't have it:

```bash
npm install -g pnpm
```

### Installation

Using pnpm:

```bash
pnpm install
```

Or using npm:

```bash
npm install
```

### Development

Run all dev servers in parallel (see package-specific scripts):

```bash
npm --prefix packages/shared dev
npm --prefix apps/frontend dev
npm --prefix apps/backend dev
```

Or run the dev command:

```bash
npm run dev
```

### Building

Build all packages:

```bash
npm run build
```

Build a specific package:

```bash
npm --prefix packages/shared run build
npm --prefix apps/backend run build
```

## Available Scripts

### Root Level

- **`npm install`** - Install dependencies for all packages
- **`npm run dev`** - Display instructions for running dev servers
- **`npm run build`** - Build all packages
- **`npm test`** - Display instructions for running tests
- **`npm run lint`** - Run ESLint across all TypeScript files
- **`npm run lint:fix`** - Run ESLint with auto-fix enabled
- **`npm run format`** - Format all files with Prettier
- **`npm run format:check`** - Check formatting without modifying files
- **`npm run type-check`** - Run TypeScript type checking without emitting

### Package-Specific Scripts

Each package has its own `package.json` with scripts. Run them with:

Using npm:

```bash
npm --prefix packages/shared run build
npm --prefix apps/frontend run dev
npm --prefix apps/backend run build
```

Or using pnpm:

```bash
pnpm --filter @monorepo/<package-name> <script>
```

## Workspace Packages

### @monorepo/shared

Shared utilities, types, and interfaces used across the monorepo.

- **Location**: `packages/shared/`
- **Main Entry**: `dist/index.js`
- **Types**: `dist/index.d.ts`

### @monorepo/frontend

Frontend application built with Vite and TypeScript.

- **Location**: `apps/frontend/`
- **Dev Server**: `pnpm --filter @monorepo/frontend dev`
- **Build Output**: `dist/`

### @monorepo/backend

Backend application for API and server logic.

- **Location**: `apps/backend/`
- **Entry Point**: `dist/index.js`

## Configuration Files

### Root Configurations

- **`tsconfig.json`** - Shared TypeScript configuration with strict mode enabled
- **`.eslintrc.json`** - Root ESLint configuration with TypeScript support
- **`.prettierrc.json`** - Prettier formatting rules
- **`.editorconfig`** - Editor configuration for consistent formatting
- **`.nvmrc`** - Node version specification (use with `nvm`)
- **`.tool-versions`** - Node version for asdf
- **`.env.example`** - Example environment variables
- **`.lintstagedrc.json`** - Git pre-commit hook configuration

### TypeScript Strict Mode

All packages inherit the root `tsconfig.json` with:

- `strict: true` - Enables all strict type checking options
- `noUnusedLocals: true` - Error on unused local variables
- `noUnusedParameters: true` - Error on unused parameters
- `noImplicitReturns: true` - Error on functions with missing return statements
- `forceConsistentCasingInFileNames: true` - Consistent file name casing

## Git Hooks

This project uses Husky + lint-staged to automatically:

1. Run ESLint on staged TypeScript/JavaScript files
2. Run Prettier on staged files
3. Prevent commits with linting/formatting errors

To bypass hooks (not recommended):

```bash
git commit --no-verify
```

## Adding New Packages

### Create a new app/package

```bash
# Create the directory structure
mkdir -p apps/new-app/src

# Create package.json with your configuration
# Create tsconfig.json extending the root configuration
# Add entry point files
```

### Update workspace references

The workspace automatically includes all subdirectories in `apps/` and `packages/`. Ensure:

1. Package has a valid `package.json`
2. New package path is valid (matches `pnpm-workspace.yaml` glob pattern)

## Contributing

1. Create a feature branch
2. Make your changes
3. Ensure linting passes: `npm run lint`
4. Ensure formatting is correct: `npm run format:check`
5. Commit your changes (git hooks will run linting automatically)
6. Push and create a pull request

## Troubleshooting

### `npm install` fails

- Ensure Node.js version matches `.nvmrc` (use `nvm use` or `asdf install`)
- Clear npm cache: `npm cache clean --force`
- Delete lockfile and reinstall: `rm package-lock.json && npm install`

### `pnpm install` fails

- Ensure Node.js version matches `.nvmrc` (use `nvm use` or `asdf install`)
- Clear cache: `pnpm store prune`
- Delete lockfile and reinstall: `rm pnpm-lock.yaml && pnpm install`

### ESLint/Prettier conflicts

- Run `npm run lint:fix` to auto-fix linting issues
- Run `npm run format` to format code
- The root ESLint config extends `eslint-config-prettier` to avoid conflicts

### Type errors with workspace packages

- Ensure the `@monorepo/` scoped package is declared in `dependencies`
- Use `workspace:*` version specifier for pnpm or local paths for npm
- Run `npm run type-check` to verify all types

## License

MIT
