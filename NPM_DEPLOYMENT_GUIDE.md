# VeloUI - NPM Deployment Guide

This guide will walk you through deploying VeloUI CLI to npm.

## Prerequisites

1. **npm Account**: Create an account at [npmjs.com](https://www.npmjs.com/signup)
2. **Node.js & npm**: Ensure you have Node.js 18+ and npm 9+ installed
3. **Git Repository** (Optional but recommended): Host your code on GitHub

## Pre-Deployment Checklist

### 1. Update Package Information

Before publishing, update the following in `/packages/cli/package.json`:

```json
{
  "author": "Your Name <your.email@example.com>",
  "repository": {
    "type": "git",
    "url": "https://github.com/YOUR_USERNAME/veloui.git",
    "directory": "packages/cli"
  },
  "homepage": "https://github.com/YOUR_USERNAME/veloui#readme",
  "bugs": {
    "url": "https://github.com/YOUR_USERNAME/veloui/issues"
  }
}
```

**Replace:**

- `Your Name <your.email@example.com>` with your actual name and email
- `YOUR_USERNAME` with your GitHub username (if using GitHub)

### 2. Verify Package Name Availability

Check if `@veloui/cli` is available on npm:

```bash
npm search @veloui/cli
```

If the name is taken, you'll need to choose a different scope or name:

- Option 1: Use your npm username as scope: `@your-username/veloui-cli`
- Option 2: Use a different name: `@veloui/components-cli` or `veloui-cli`

### 3. Build the Package

Ensure the package builds successfully:

```bash
cd packages/cli
npm run build
```

### 4. Test Locally

Test the CLI locally before publishing:

```bash
# From the CLI package directory
npm link

# Test the command
veloui --help
veloui --version

# Clean up
npm unlink -g @veloui/cli
```

## Deployment Steps

### Step 1: Login to npm

```bash
npm login
```

You'll be prompted for:

- Username
- Password
- Email
- One-time password (if 2FA is enabled)

Verify you're logged in:

```bash
npm whoami
```

### Step 2: Set Package Access (for scoped packages)

Since `@veloui/cli` is a scoped package, you need to decide on access:

**Option A: Public Package (Free)**

```bash
cd packages/cli
npm publish --access public
```

**Option B: Private Package (Requires paid npm account)**

```bash
cd packages/cli
npm publish
```

### Step 3: Publish the Package

From the CLI package directory:

```bash
cd /home/appgambit/practice/component-library/packages/cli

# Dry run to see what will be published
npm publish --dry-run

# Actually publish
npm publish --access public
```

### Step 4: Verify Publication

1. Check on npm: `https://www.npmjs.com/package/@veloui/cli`
2. Test installation:
   ```bash
   npx @veloui/cli@latest --version
   ```

## Post-Deployment

### 1. Add npm Badge to README

Add this badge to your main README.md:

```markdown
[![npm version](https://badge.fury.io/js/@veloui%2Fcli.svg)](https://www.npmjs.com/package/@veloui/cli)
[![npm downloads](https://img.shields.io/npm/dm/@veloui/cli.svg)](https://www.npmjs.com/package/@veloui/cli)
```

### 2. Create a GitHub Release (if using GitHub)

```bash
git tag -a v0.1.0 -m "Release v0.1.0"
git push origin v0.1.0
```

Then create a release on GitHub with release notes.

## Updating the Package

When you make changes and want to publish a new version:

### 1. Update Version

Use semantic versioning (MAJOR.MINOR.PATCH):

```bash
cd packages/cli

# Patch release (0.1.0 -> 0.1.1) - Bug fixes
npm version patch

# Minor release (0.1.0 -> 0.2.0) - New features
npm version minor

# Major release (0.1.0 -> 1.0.0) - Breaking changes
npm version major
```

### 2. Publish Update

```bash
npm publish --access public
```

### 3. Update Git Tags

```bash
git push origin main --tags
```

## Common Issues & Solutions

### Issue: Package name already exists

**Solution**: Change the package name or use a different scope

### Issue: 403 Forbidden

**Solution**:

- Make sure you're logged in: `npm whoami`
- For scoped packages, use `--access public`
- Verify you have permission to publish to that scope

### Issue: Registry components not included

**Solution**: The registry is in the parent directory. You have two options:

1. Copy registry to CLI package before publishing
2. Host registry online and fetch it at runtime (recommended)

### Issue: Build fails before publish

**Solution**: The `prepublishOnly` script runs automatically. Ensure TypeScript compiles without errors.

## Recommended: Host Registry Online

For better reliability, host your component registry online:

### Option 1: GitHub Raw

1. Push your code to GitHub
2. Update CLI to fetch from: `https://raw.githubusercontent.com/YOUR_USERNAME/veloui/main/registry/index.json`

### Option 2: npm Package

Create a separate package `@veloui/registry` with just the registry files

### Option 3: CDN

Host on a CDN like jsDelivr or unpkg

Update the registry URL in `/packages/cli/src/utils/registry.ts`

## Security Best Practices

1. **Enable 2FA** on your npm account
2. **Use npm tokens** for CI/CD instead of passwords
3. **Review files** before publishing with `npm publish --dry-run`
4. **Use .npmignore** to exclude sensitive files
5. **Keep dependencies updated** regularly

## Quick Reference Commands

```bash
# Login
npm login

# Check login status
npm whoami

# Test package locally
npm link

# Dry run publish
npm publish --dry-run

# Publish
npm publish --access public

# Update version
npm version patch|minor|major

# View package info
npm view @veloui/cli

# Unpublish (within 72 hours)
npm unpublish @veloui/cli@0.1.0
```

## Next Steps After Publishing

1. ✅ Test installation: `npx @veloui/cli@latest init`
2. ✅ Update main README with npm installation instructions
3. ✅ Share on social media, dev.to, Reddit, etc.
4. ✅ Create documentation website (optional)
5. ✅ Set up CI/CD for automated publishing
6. ✅ Monitor npm download stats

## Support

If you encounter issues:

- Check npm status: https://status.npmjs.org/
- npm documentation: https://docs.npmjs.com/
- npm support: https://www.npmjs.com/support

---

**Ready to publish?** Follow the steps above and your VeloUI CLI will be live on npm! 🚀
