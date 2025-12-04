# VeloUI CLI

A CLI tool for installing beautiful React UI components from VeloUI into your project.

## Installation

You don't need to install the CLI globally. Use it directly with `npx`:

```bash
npx @veloui/cli@latest init
```

## Usage

### Initialize Your Project

Set up your project with all required dependencies and configuration:

```bash
npx @veloui/cli@latest init
```

This will:

- Install Tailwind CSS and required dependencies
- Create configuration files (tailwind.config.js, postcss.config.js)
- Set up global styles with CSS variables
- Create utility functions
- Set up the components directory

### Add Components

Add individual components to your project:

```bash
# Add a specific component
npx @veloui/cli@latest add button

# Add multiple components
npx @veloui/cli@latest add button input card

# Interactive selection
npx @veloui/cli@latest add

# Add all components
npx @veloui/cli@latest add --all
```

### Options

#### init

- `-y, --yes` - Skip confirmation prompts

#### add

- `-a, --all` - Install all available components
- `-o, --overwrite` - Overwrite existing components

## Available Components

- **button** - A versatile button component with multiple variants and sizes
- **input** - A styled input component with focus states
- **card** - A card container with header, content, and footer sections
- **dialog** - A modal dialog with backdrop and animations
- **select** - A custom select dropdown with keyboard navigation

## Framework Support

VeloUI CLI works with:

- ✅ Vite + React
- ✅ Next.js (App Router & Pages Router)
- ✅ Create React App
- ✅ Any React-based framework

## Requirements

- Node.js 18.0.0 or higher
- npm 9.0.0 or higher
- A React project with TypeScript

## Features

- 🎨 **Beautiful Components** - Professional UI components with smooth animations
- 📦 **Copy & Paste** - Components are copied directly into your project
- 🔧 **TypeScript** - Full type safety
- ⚡ **Tailwind CSS** - Fully customizable with utility classes
- ♿ **Accessible** - Built on Radix UI primitives

## License

MIT

## Links

- [GitHub Repository](https://github.com/YOUR_USERNAME/veloui)
- [Documentation](https://github.com/YOUR_USERNAME/veloui#readme)
- [Report Issues](https://github.com/YOUR_USERNAME/veloui/issues)
