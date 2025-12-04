#!/usr/bin/env node

import { Command } from "commander";
import { init } from "./commands/init.js";
import { add } from "./commands/add.js";

const program = new Command();

program
  .name("veloui")
  .description("VeloUI CLI - CLI tool for installing beautiful React UI components")
  .version("0.1.0");

program
  .command("init")
  .description("Initialize your project with required dependencies and configuration")
  .option("-y, --yes", "Skip confirmation prompts")
  .action(init);

program
  .command("add [components...]")
  .description("Add components to your project")
  .option("-a, --all", "Install all available components")
  .option("-o, --overwrite", "Overwrite existing components")
  .action(add);

program.parse();
