import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sourceRegistry = path.join(__dirname, "../../../registry");
const targetRegistry = path.join(__dirname, "../registry");

async function copyRegistry() {
  try {
    console.log("📦 Copying registry files...");

    // Remove existing registry if it exists
    if (fs.existsSync(targetRegistry)) {
      await fs.remove(targetRegistry);
    }

    // Copy registry
    await fs.copy(sourceRegistry, targetRegistry);

    console.log("✅ Registry copied successfully!");
    console.log(`   From: ${sourceRegistry}`);
    console.log(`   To: ${targetRegistry}`);
  } catch (error) {
    console.error("❌ Failed to copy registry:", error);
    process.exit(1);
  }
}

copyRegistry();
