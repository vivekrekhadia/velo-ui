# Registry Publishing Strategy

## Current Issue

The registry files are located at `../../registry/` relative to the CLI package, which won't work when published to npm.

## Solution Options

### Option 1: Bundle Registry with CLI (Recommended for v0.1.0)

Copy the registry into the CLI package before publishing.

**Steps:**

1. Create a `registry/` directory inside `packages/cli/`
2. Copy registry files there
3. Update paths in `registry.ts`
4. Include in package.json `files` array

**Pros:**

- Simple and works offline
- No external dependencies
- Fast component installation

**Cons:**

- Larger package size
- Need to republish CLI for component updates

### Option 2: Host Registry on GitHub (Recommended for production)

Fetch registry from GitHub raw URLs at runtime.

**Pros:**

- Update components without republishing CLI
- Smaller CLI package
- Can version registry separately

**Cons:**

- Requires internet connection
- Slightly slower (needs HTTP request)

### Option 3: Separate Registry Package

Publish `@veloui/registry` as a separate npm package.

**Pros:**

- Can update independently
- Semantic versioning for registry
- Works offline after install

**Cons:**

- More complex setup
- Users need to install both packages

## Recommended Approach

**For v0.1.0**: Use Option 1 (Bundle Registry)

- Quick to implement
- Reliable for initial release
- Easy to test

**For v0.2.0+**: Migrate to Option 2 (GitHub)

- More scalable
- Better for frequent component updates
- Industry standard (shadcn/ui uses this)

## Implementation

See the updated files:

- `packages/cli/scripts/copy-registry.js` - Script to copy registry before build
- `packages/cli/package.json` - Updated build script
- Updated paths in registry utilities
