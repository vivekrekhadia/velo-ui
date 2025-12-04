import fs from "fs-extra";
import path from "path";
import { execa } from "execa";
import ora from "ora";
import chalk from "chalk";
import prompts from "prompts";
import { detectFramework } from "../utils/framework.js";

export async function init(options: { yes?: boolean }) {
  console.log(chalk.bold.cyan("\n🎨 Welcome to VeloUI!\n"));

  const cwd = process.cwd();

  // Detect framework
  const spinner = ora("Detecting framework...").start();
  const framework = await detectFramework(cwd);
  spinner.succeed(`Detected framework: ${chalk.green(framework)}`);

  // Confirm with user
  if (!options.yes) {
    const { confirm } = await prompts({
      type: "confirm",
      name: "confirm",
      message: "This will install dependencies and create configuration files. Continue?",
      initial: true,
    });

    if (!confirm) {
      console.log(chalk.yellow("Initialization cancelled."));
      process.exit(0);
    }
  }

  // Install Tailwind CSS and dependencies
  spinner.start("Installing dependencies...");
  try {
    const dependencies = [
      "tailwindcss",
      "autoprefixer",
      "postcss",
      "class-variance-authority",
      "clsx",
      "tailwind-merge",
      "@radix-ui/react-dialog",
      "@radix-ui/react-select",
      "@radix-ui/react-slot",
    ];

    await execa("npm", ["install", "-D", ...dependencies], { cwd });
    spinner.succeed("Dependencies installed");
  } catch (error) {
    spinner.fail("Failed to install dependencies");
    console.error(error);
    process.exit(1);
  }

  // Create Tailwind config
  spinner.start("Creating Tailwind configuration...");
  const tailwindConfig = `/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [],
}
`;

  await fs.writeFile(path.join(cwd, "tailwind.config.js"), tailwindConfig);
  spinner.succeed("Tailwind configuration created");

  // Create PostCSS config
  const postcssConfig = `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
`;
  await fs.writeFile(path.join(cwd, "postcss.config.js"), postcssConfig);

  // Create globals.css
  spinner.start("Creating global styles...");
  const srcDir = framework === "Next.js" ? "app" : "src";
  const stylesDir = path.join(cwd, srcDir);

  await fs.ensureDir(stylesDir);

  const globalsCss = `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary: 221.2 83.2% 53.3%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;
    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96.1%;
    --accent-foreground: 222.2 47.4% 11.2%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 221.2 83.2% 53.3%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --primary: 217.2 91.2% 59.8%;
    --primary-foreground: 222.2 47.4% 11.2%;
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 224.3 76.3% 48%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}
`;

  const globalsPath = framework === "Next.js" ? path.join(stylesDir, "globals.css") : path.join(stylesDir, "index.css");

  await fs.writeFile(globalsPath, globalsCss);
  spinner.succeed("Global styles created");

  // Create utils.ts
  spinner.start("Creating utility functions...");
  const libDir = path.join(cwd, srcDir, "lib");
  await fs.ensureDir(libDir);

  const utilsContent = `import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
`;

  await fs.writeFile(path.join(libDir, "utils.ts"), utilsContent);
  spinner.succeed("Utility functions created");

  // Create components directory
  const componentsDir = path.join(cwd, srcDir, "components", "ui");
  await fs.ensureDir(componentsDir);

  console.log(chalk.green.bold("\n✅ Initialization complete!\n"));
  console.log(chalk.cyan("Next steps:"));
  console.log(chalk.gray("  1. Add components: ") + chalk.white("npx veloui add button"));
  console.log(chalk.gray("  2. Import and use: ") + chalk.white('import { Button } from "@/components/ui/button"'));
  console.log();
}
