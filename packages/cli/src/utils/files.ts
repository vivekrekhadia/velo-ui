import fs from "fs-extra";
import path from "path";
import { getComponentFiles } from "./registry.js";
import { getComponentsPath } from "./framework.js";

export async function copyComponentFiles(
  cwd: string,
  framework: "Vite" | "Next.js",
  componentName: string,
  _metadata: any,
  overwrite: boolean = false
) {
  const componentsPath = getComponentsPath(framework);
  const targetDir = path.join(cwd, componentsPath);

  // Ensure target directory exists
  await fs.ensureDir(targetDir);

  // Get component files from registry
  const files = await getComponentFiles(componentName);

  // Copy each file
  for (const [filename, content] of Object.entries(files)) {
    const targetPath = path.join(targetDir, filename);

    // Check if file exists
    if (fs.existsSync(targetPath) && !overwrite) {
      throw new Error(`File ${filename} already exists. Use --overwrite to replace it.`);
    }

    // Write file
    await fs.writeFile(targetPath, content, "utf-8");
  }

  return true;
}

export function processTemplate(content: string, variables: Record<string, string>): string {
  let processed = content;

  for (const [key, value] of Object.entries(variables)) {
    const regex = new RegExp(`{{${key}}}`, "g");
    processed = processed.replace(regex, value);
  }

  return processed;
}
