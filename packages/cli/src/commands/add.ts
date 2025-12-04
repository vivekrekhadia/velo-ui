import fs from "fs-extra";
import path from "path";
import ora from "ora";
import chalk from "chalk";
import prompts from "prompts";
import { getRegistry, getComponentMetadata } from "../utils/registry.js";
import { copyComponentFiles } from "../utils/files.js";
import { detectFramework } from "../utils/framework.js";

export async function add(components: string[], options: { all?: boolean; overwrite?: boolean }) {
  const cwd = process.cwd();

  // Check if project is initialized
  const framework = await detectFramework(cwd);
  const srcDir = framework === "Next.js" ? "app" : "src";
  const utilsPath = path.join(cwd, srcDir, "lib", "utils.ts");

  if (!fs.existsSync(utilsPath)) {
    console.log(chalk.red('❌ Project not initialized. Run "npx veloui init" first.'));
    process.exit(1);
  }

  // Get registry
  const spinner = ora("Loading component registry...").start();
  const registry = await getRegistry();
  spinner.succeed("Registry loaded");

  // Determine which components to install
  let componentsToInstall: string[] = [];

  if (options.all) {
    componentsToInstall = registry.components.map((c: any) => c.name);
  } else if (components.length === 0) {
    // Interactive selection
    const { selected } = await prompts({
      type: "multiselect",
      name: "selected",
      message: "Select components to install",
      choices: registry.components.map((c: any) => ({
        title: c.name,
        value: c.name,
        description: c.description,
      })),
      min: 1,
    });

    if (!selected || selected.length === 0) {
      console.log(chalk.yellow("No components selected."));
      process.exit(0);
    }

    componentsToInstall = selected;
  } else {
    componentsToInstall = components;
  }

  // Validate components exist
  const availableComponents = registry.components.map((c: any) => c.name);
  const invalidComponents = componentsToInstall.filter((c) => !availableComponents.includes(c));

  if (invalidComponents.length > 0) {
    console.log(chalk.red(`❌ Invalid components: ${invalidComponents.join(", ")}`));
    console.log(chalk.gray(`Available: ${availableComponents.join(", ")}`));
    process.exit(1);
  }

  // Resolve dependencies
  const allComponents = new Set<string>();
  const resolveDependencies = (componentName: string) => {
    if (allComponents.has(componentName)) return;

    allComponents.add(componentName);
    const metadata = getComponentMetadata(registry, componentName);

    if (metadata.dependencies) {
      metadata.dependencies.forEach((dep: string) => {
        resolveDependencies(dep);
      });
    }
  };

  componentsToInstall.forEach(resolveDependencies);

  // Show what will be installed
  console.log(chalk.cyan("\n📦 Components to install:"));
  Array.from(allComponents).forEach((c) => {
    const isDependency = !componentsToInstall.includes(c);
    console.log(isDependency ? chalk.gray(`  - ${c} (dependency)`) : chalk.white(`  - ${c}`));
  });

  // Confirm
  const { confirm } = await prompts({
    type: "confirm",
    name: "confirm",
    message: `Install ${allComponents.size} component(s)?`,
    initial: true,
  });

  if (!confirm) {
    console.log(chalk.yellow("Installation cancelled."));
    process.exit(0);
  }

  // Install components
  for (const componentName of Array.from(allComponents)) {
    const installSpinner = ora(`Installing ${componentName}...`).start();

    try {
      const metadata = getComponentMetadata(registry, componentName);
      await copyComponentFiles(cwd, framework, componentName, metadata, options.overwrite);
      installSpinner.succeed(`Installed ${chalk.green(componentName)}`);
    } catch (error) {
      installSpinner.fail(`Failed to install ${componentName}`);
      console.error(error);
    }
  }

  console.log(chalk.green.bold("\n✅ Installation complete!\n"));
  console.log(chalk.cyan("Import components:"));
  Array.from(allComponents).forEach((c) => {
    console.log(chalk.gray(`  import { ${toPascalCase(c)} } from "@/components/ui/${c}"`));
  });
  console.log();
}

function toPascalCase(str: string): string {
  return str
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");
}
