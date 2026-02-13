#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const pkgPath = path.join(__dirname, '..', 'package.json');
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));

// Create hostonai package.json
const hostonaiPkg = {
  ...pkg,
  name: 'hostonai',
  description: 'HostonAI CLI - Domain quick setup tool'
};

// Write temporary package.json
fs.writeFileSync(pkgPath, JSON.stringify(hostonaiPkg, null, 2));

try {
  console.log('Publishing hostonai...');
  execSync('npm publish --access public', { stdio: 'inherit', cwd: path.join(__dirname, '..') });
  console.log('hostonai published successfully!');
} catch (err) {
  console.error('Failed to publish hostonai:', err.message);
} finally {
  // Restore original package.json
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));
}
