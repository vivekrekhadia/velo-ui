import path from "path";
import { fileURLToPath } from "url";
import fs from "fs-extra";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getRegistryPath() {
  // Priority 1: Bundled registry (production/build)
  // dist/utils/registry.js -> ../../registry
  const bundledPath = path.join(__dirname, "../../registry");
  if (fs.existsSync(path.join(bundledPath, "index.json"))) {
    return bundledPath;
  }

  // Priority 2: Workspace registry (development)
  // src/utils/registry.ts -> ../../../registry
  const workspacePath = path.join(__dirname, "../../../registry");
  if (fs.existsSync(path.join(workspacePath, "index.json"))) {
    return workspacePath;
  }

  throw new Error("Component registry not found. Please ensure the registry is built or available.");
}

export async function getRegistry() {
  const registryPath = path.join(getRegistryPath(), "index.json");
  return await fs.readJson(registryPath);
}

export function getComponentMetadata(registry: any, componentName: string) {
  const component = registry.components.find((c: any) => c.name === componentName);

  if (!component) {
    throw new Error(`Component "${componentName}" not found in registry`);
  }

  return component;
}

export async function getComponentFiles(componentName: string) {
  const registryPath = getRegistryPath();
  const componentDir = path.join(registryPath, "components", componentName);

  if (!fs.existsSync(componentDir)) {
    throw new Error(`Component files for "${componentName}" not found`);
  }

  const files = await fs.readdir(componentDir);
  const fileContents: Record<string, string> = {};

  for (const file of files) {
    const filePath = path.join(componentDir, file);
    fileContents[file] = await fs.readFile(filePath, "utf-8");
  }

  return fileContents;
}
