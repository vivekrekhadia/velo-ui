import fs from 'fs-extra';
import path from 'path';

export async function detectFramework(cwd: string): Promise<'Vite' | 'Next.js'> {
  const packageJsonPath = path.join(cwd, 'package.json');
  
  if (!fs.existsSync(packageJsonPath)) {
    throw new Error('package.json not found. Are you in a project directory?');
  }

  const packageJson = await fs.readJson(packageJsonPath);
  const dependencies = {
    ...packageJson.dependencies,
    ...packageJson.devDependencies,
  };

  if (dependencies.next) {
    return 'Next.js';
  }

  if (dependencies.vite) {
    return 'Vite';
  }

  // Default to Vite if unclear
  return 'Vite';
}

export function getComponentsPath(framework: 'Vite' | 'Next.js'): string {
  const srcDir = framework === 'Next.js' ? 'app' : 'src';
  return path.join(srcDir, 'components', 'ui');
}

export function getLibPath(framework: 'Vite' | 'Next.js'): string {
  const srcDir = framework === 'Next.js' ? 'app' : 'src';
  return path.join(srcDir, 'lib');
}
