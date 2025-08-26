#!/usr/bin/env node

const { execSync } = require('child_process');
const rimraf = require('rimraf');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const args = process.argv.slice(2);
const projectName = args[0] || 'varun-react-app';
const repoUrl = process.env.REPO_URL || 'https://github.com/varun-it25/React_Template.git';

console.log(`Cloning template into "${projectName}"...`);

try {
  execSync(`git clone ${repoUrl} ${projectName}`, { stdio: 'inherit' });

  const gitFolderPath = path.join(projectName, '.git');
  rimraf.sync(gitFolderPath);

  console.log('✅ Done! Your React app is ready.');
  console.log(`👉 cd ${projectName} && npm install`);
} catch (err) {
  console.error('❌ Failed:', err.message);
  process.exit(1);
}