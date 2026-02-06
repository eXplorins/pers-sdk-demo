# Distribution Guide

## How to Package and Ship This Demo

### For Zip Distribution

1. **Clean the package** (remove development files):
   ```bash
   npm run clean
   rm -rf node_modules .yalc yalc.lock
   ```

2. **Create the zip**:
   ```bash
   cd ..
   zip -r pers-sdk-demo.zip pers-sdk-demo -x "*.git*" "*node_modules*" "*.yalc*" "*dist*"
   ```
   
   **Windows PowerShell**:
   ```powershell
   Compress-Archive -Path pers-sdk-demo -DestinationPath pers-sdk-demo.zip -Force
   ```

3. **What's included in the zip**:
   - `src/` - TypeScript demo source code
   - `package.json` - Dependencies and scripts
   - `tsconfig.json` - TypeScript configuration
   - `.env.example` - Configuration template
   - `README.md` - Complete usage instructions

### Recipient Setup

Recipients need to:

1. **Extract the zip**
   ```bash
   unzip pers-sdk-demo.zip
   cd pers-sdk-demo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure credentials**
   ```bash
   cp .env.example .env
   # Edit .env with their credentials
   ```

4. **Run the demo**
   ```bash
   npm start
   ```

### Requirements

Recipients need:
- Node.js 18 or higher
- npm (comes with Node.js)
- PERS credentials (JWT token and project key)

### File Size

After npm install, the package is approximately:
- **Zipped**: ~10-20 KB (source only)
- **With node_modules**: ~50-100 MB (after installation)

### For GitHub/GitLab Distribution

Alternatively, you can:

1. **Initialize git repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: PERS SDK Node.js demo"
   ```

2. **Push to repository**:
   ```bash
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

3. **Recipients clone and run**:
   ```bash
   git clone <repo-url>
   cd pers-sdk-demo
   npm install
   cp .env.example .env
   # Configure .env
   npm start
   ```

### For npm Package Distribution

To publish as a scoped package example:

1. **Update package.json**:
   - Set `"private": false`
   - Choose appropriate name: `@your-org/pers-sdk-demo-example`

2. **Publish**:
   ```bash
   npm login
   npm publish --access public
   ```

3. **Recipients install**:
   ```bash
   npx @your-org/pers-sdk-demo-example
   ```

## What Recipients Can't See

The zip includes only:
- ✅ Source code
- ✅ Configuration files
- ✅ Documentation
- ✅ Package dependencies list

It does NOT include:
- ❌ Compiled JavaScript (recipients build it)
- ❌ node_modules (recipients install them)
- ❌ Your credentials (they use their own)
- ❌ Git history

## Security Notes

Before distributing:
- ✅ Ensure no `.env` file with real credentials is included
- ✅ Verify `.gitignore` excludes sensitive files
- ✅ Check no API keys are hardcoded in source
- ✅ Review README for any internal-only information

## Testing the Distribution

Before shipping, test it:

1. Create the zip
2. Extract to a new directory
3. Try the recipient setup steps
4. Verify the demo runs correctly
