# Contributing to Invoice App

Thank you for your interest in contributing to Invoice App! This guide will help you get started.

## How to Contribute

### Reporting Bugs

If you find a bug, please open an issue using the **Bug Report** template. Include:
- A clear description of the bug
- Steps to reproduce the issue
- Expected vs actual behavior
- Screenshots if applicable
- Your environment details (OS, Node.js version, browser)

### Suggesting Features

Have an idea? Open an issue using the **Feature Request** template. Describe:
- What you'd like to see
- Why it would be useful
- Any implementation ideas you have

### Submitting Pull Requests

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feat/your-feature`
3. **Make** your changes
4. **Run lint** to ensure code quality: `yarn lint`
5. **Commit** with a conventional commit message (see below)
6. **Push** to your fork: `git push origin feat/your-feature`
7. **Open** a Pull Request against the `main` branch

## Development Setup

Please refer to the [Getting Started](./README.md#-getting-started) section in the README for setting up your local development environment.

## Code Style

This project uses strict coding standards:

- **TypeScript** with strict mode enabled
- **ESLint** + **Prettier** for linting and formatting (already configured)
- Run `yarn lint` before submitting any changes

## Commit Message Convention

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>: <short description>
```

**Types:**
| Type | Description |
|---|---|
| `feat` | A new feature |
| `fix` | A bug fix |
| `docs` | Documentation changes |
| `style` | Code style changes (formatting, no logic change) |
| `refactor` | Code refactoring |
| `chore` | Build process or tooling changes |

**Examples:**
- `feat: add invoice PDF batch export`
- `fix: resolve currency format issue`
- `docs: update API reference`

## Questions?

If you have questions, feel free to open an issue for discussion. We're happy to help!
