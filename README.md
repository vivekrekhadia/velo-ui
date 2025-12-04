# VeloUI

A professional, shadcn-style React component library with TypeScript support, beautiful animations, and compatibility with both Vite and Next.js frameworks.

## Features

✨ **Beautiful Components** - Professional UI components with smooth animations and modern design  
🎨 **Tailwind CSS** - Fully customizable with Tailwind utility classes  
📦 **Copy & Paste** - Components are copied directly into your project for full control  
🔧 **TypeScript** - Full type safety with TypeScript support  
⚡ **Framework Agnostic** - Works with Vite, Next.js, and other React frameworks  
♿ **Accessible** - Built on Radix UI primitives for accessibility

## Quick Start

### Installation

Initialize your project with the required dependencies:

```bash
npx @veloui/cli@latest init
```

This will:

- Install Tailwind CSS and required dependencies
- Create configuration files (tailwind.config.js, postcss.config.js)
- Set up global styles with CSS variables
- Create utility functions

### Adding Components

Add components to your project:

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

## Available Components

- **Button** - Versatile button with multiple variants (default, destructive, outline, secondary, ghost, link) and sizes
- **Input** - Styled input field with focus states and animations
- **Card** - Composable card container with header, content, and footer sections
- **Dialog** - Modal dialog with backdrop, animations, and accessibility features
- **Select** - Custom dropdown select with keyboard navigation

## Usage Examples

### Button

\`\`\`tsx
import { Button } from "@/components/ui/button"

export function Example() {
return (
<div className="flex gap-2">
<Button>Default</Button>
<Button variant="destructive">Delete</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button loading>Loading...</Button>
</div>
)
}
\`\`\`

### Input

\`\`\`tsx
import { Input } from "@/components/ui/input"

export function Example() {
return (
<div className="w-full max-w-sm">
<Input type="email" placeholder="Email" />
</div>
)
}
\`\`\`

### Card

\`\`\`tsx
import {
Card,
CardContent,
CardDescription,
CardFooter,
CardHeader,
CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function Example() {
return (
<Card>
<CardHeader>
<CardTitle>Card Title</CardTitle>
<CardDescription>Card description goes here</CardDescription>
</CardHeader>
<CardContent>
<p>Card content</p>
</CardContent>
<CardFooter>
<Button>Action</Button>
</CardFooter>
</Card>
)
}
\`\`\`

### Dialog

\`\`\`tsx
import {
Dialog,
DialogContent,
DialogDescription,
DialogHeader,
DialogTitle,
DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

export function Example() {
return (
<Dialog>
<DialogTrigger asChild>
<Button>Open Dialog</Button>
</DialogTrigger>
<DialogContent>
<DialogHeader>
<DialogTitle>Are you sure?</DialogTitle>
<DialogDescription>
This action cannot be undone.
</DialogDescription>
</DialogHeader>
</DialogContent>
</Dialog>
)
}
\`\`\`

### Select

\`\`\`tsx
import {
Select,
SelectContent,
SelectItem,
SelectTrigger,
SelectValue,
} from "@/components/ui/select"

export function Example() {
return (
<Select>
<SelectTrigger className="w-[180px]">
<SelectValue placeholder="Select a fruit" />
</SelectTrigger>
<SelectContent>
<SelectItem value="apple">Apple</SelectItem>
<SelectItem value="banana">Banana</SelectItem>
<SelectItem value="orange">Orange</SelectItem>
</SelectContent>
</Select>
)
}
\`\`\`

## Customization

All components use Tailwind CSS classes and can be customized by:

1. **Modifying the component files** - Since components are copied to your project, you have full control
2. **Using className prop** - Pass custom Tailwind classes to override styles
3. **Updating CSS variables** - Modify the theme in `globals.css`
4. **Extending Tailwind config** - Add custom colors, animations, etc. in `tailwind.config.js`

## Dark Mode

The library includes built-in dark mode support. Add the `dark` class to your root element:

\`\`\`tsx

<html className="dark">
  {/* Your app */}
</html>
\`\`\`

Or use a dark mode toggle with `next-themes` or similar libraries.

## Framework-Specific Notes

### Vite

Components will be installed in `src/components/ui/`

### Next.js

Components will be installed in `app/components/ui/` (App Router) or `src/components/ui/` depending on your setup.

## Dependencies

The library uses these peer dependencies:

- React 18+
- Tailwind CSS 3+
- Radix UI primitives (installed automatically)
- class-variance-authority
- clsx
- tailwind-merge

## License

MIT

## Credits

Inspired by [shadcn/ui](https://ui.shadcn.com) - Built with Radix UI and Tailwind CSS.
