# Publishing This Demo

## Option 1: Standalone Public Repository (Recommended)

Create a dedicated public repo that people can easily find and clone.

### Steps:

1. **Copy to a new directory outside the monorepo**:
   ```powershell
   # Create a fresh copy
   xcopy "C:\Users\SupiDani\Documents\dev projects\SDKs\PERS-sdks\packages\pers-sdk-demo" "C:\Users\SupiDani\Documents\pers-sdk-node-demo" /E /I
   cd "C:\Users\SupiDani\Documents\pers-sdk-node-demo"
   
   # Clean up monorepo artifacts
   Remove-Item -Recurse -Force node_modules, dist, .yalc, yalc.lock -ErrorAction SilentlyContinue
   ```

2. **Initialize git**:
   ```powershell
   git init
   git add .
   git commit -m "Initial commit: PERS SDK Node.js demo"
   ```

3. **Create GitHub repository**:
   - Go to https://github.com/new
   - Name: `pers-sdk-node-demo` or `pers-sdk-examples`
   - Description: "Server-side Node.js demo for the PERS SDK"
   - Make it **Public**
   - Don't initialize with README (you already have one)

4. **Push to GitHub**:
   ```powershell
   git remote add origin https://github.com/YOUR-ORG/pers-sdk-node-demo.git
   git branch -M main
   git push -u origin main
   ```

5. **Add topics** (on GitHub):
   - `pers-sdk`
   - `loyalty-platform`
   - `blockchain`
   - `nodejs-demo`
   - `webauthn`

### Recipients Use It:

```bash
git clone https://github.com/YOUR-ORG/pers-sdk-node-demo.git
cd pers-sdk-node-demo
npm install
cp .env.example .env
# Edit .env with credentials
npm start
```

**Perfect for**: 
- Public SDK examples
- Community contributions
- Documentation links
- Getting started guides

---

## Option 2: Keep in Monorepo

Leave it in `packages/pers-sdk-demo` within the existing PERS-sdks repository.

### Advantages:
- ✅ Already set up with yalc for development
- ✅ Easy to keep in sync with SDK changes
- ✅ Shared tooling and dependencies

### Access:
```bash
git clone https://github.com/YOUR-ORG/PERS-sdks.git
cd PERS-sdks/packages/pers-sdk-demo
npm install
npm start
```

**Perfect for**:
- Internal team use
- SDK development workflow
- Private examples

---

## Option 3: Examples Repository

Create a dedicated `pers-sdk-examples` repo with multiple demos.

### Structure:
```
pers-sdk-examples/
├── node-server/          # This demo
├── express-api/          # Future: Express integration
├── aws-lambda/           # Future: Serverless
├── nestjs/               # Future: NestJS
└── README.md            # Overview of all examples
```

### Steps:

1. **Create examples repo**:
   ```powershell
   mkdir "C:\Users\SupiDani\Documents\pers-sdk-examples"
   cd "C:\Users\SupiDani\Documents\pers-sdk-examples"
   
   # Copy this demo
   xcopy "..\SDKs\PERS-sdks\packages\pers-sdk-demo" "node-server" /E /I
   
   # Initialize
   git init
   git add .
   git commit -m "Add Node.js server demo"
   ```

2. **Create root README**:
   ```markdown
   # PERS SDK Examples
   
   Official examples for the PERS SDK in different environments.
   
   ## Available Examples
   
   - [Node.js Server](./node-server) - Basic server-side integration
   - More coming soon...
   ```

3. **Push to GitHub**:
   ```powershell
   git remote add origin https://github.com/YOUR-ORG/pers-sdk-examples.git
   git push -u origin main
   ```

**Perfect for**:
- Multiple example types
- Organized demo collection
- Easy navigation between examples

---

## Recommendation

**For a single demo → Option 1 (Standalone Repo)**
- Simpler to discover
- Focused documentation
- Easy to link: "See example at github.com/org/pers-sdk-node-demo"

**For multiple demos → Option 3 (Examples Repo)**
- Organized collection
- Single place for all examples
- Can add framework-specific demos later

**For internal use only → Option 2 (Monorepo)**
- No extra maintenance
- Stays in sync with SDK development

---

## After Publishing

### 1. Link from SDK documentation

In the main SDK README, add:

```markdown
## Examples

- [Node.js Server Demo](https://github.com/YOUR-ORG/pers-sdk-node-demo) - Complete server-side example
```

### 2. Add badges to demo README

```markdown
[![npm version](https://badge.fury.io/js/@explorins%2Fpers-sdk.svg)](https://www.npmjs.com/package/@explorins/pers-sdk)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
```

### 3. Enable GitHub features

- ✅ Issues (for questions/feedback)
- ✅ Discussions (for community help)
- ✅ Topics/tags (for discoverability)

### 4. Add to package.json repository field

```json
{
  "repository": {
    "type": "git",
    "url": "https://github.com/YOUR-ORG/pers-sdk-node-demo.git"
  },
  "bugs": {
    "url": "https://github.com/YOUR-ORG/pers-sdk-node-demo/issues"
  },
  "homepage": "https://github.com/YOUR-ORG/pers-sdk-node-demo#readme"
}
```

---

## Comparison

| Feature | Zip | Standalone Repo | Monorepo | Examples Repo |
|---------|-----|-----------------|----------|---------------|
| Easy to find | ❌ | ✅ | 🟡 | ✅ |
| Get updates | ❌ | ✅ | ✅ | ✅ |
| One-click clone | ❌ | ✅ | 🟡 | ✅ |
| Feedback via issues | ❌ | ✅ | 🟡 | ✅ |
| SEO/discoverability | ❌ | ✅ | 🟡 | ✅ |
| No GitHub needed | ✅ | ❌ | ❌ | ❌ |
| Simplest distribution | ✅ | 🟡 | ❌ | ❌ |

**Winner for public demo: Standalone Repository** 🏆
