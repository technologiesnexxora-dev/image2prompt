const fs = require('fs-extra');
const path = require('path');

async function build() {
  const projectRoot = path.resolve(__dirname, '..');
  const distDir = path.join(projectRoot, 'dist');

  console.log('Starting build process...');

  // 1. Clean and recreate dist folder
  await fs.remove(distDir);
  await fs.ensureDir(distDir);
  console.log(`Cleaned and created dist directory at ${distDir}`);

  // 2. Copy only the necessary folders and files
  const itemsToCopy = ['public', 'src', 'package.json', 'tsconfig.json'];

  for (const item of itemsToCopy) {
    const srcPath = path.join(projectRoot, item);
    if (await fs.pathExists(srcPath)) {
      await fs.copy(srcPath, path.join(distDir, item));
      console.log(`Copied: ${item}`);
    }
  }

  console.log('✅ Build finished successfully.');
}

build().catch((err) => {
  console.error('❌ Build failed:', err);
  process.exit(1);
});
