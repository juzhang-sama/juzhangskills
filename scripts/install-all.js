#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const SKILLS_DIR = path.join(__dirname, '..', 'skills');
const TARGET_DIR = path.join(process.cwd(), '.augment', 'skills');

function copyDir(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  
  const entries = fs.readdirSync(src, { withFileTypes: true });
  
  for (let entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

const skills = fs.readdirSync(SKILLS_DIR);

console.log('📦 Installing all Augment skills...\n');

let successCount = 0;
let failCount = 0;

skills.forEach(skill => {
  const skillPath = path.join(SKILLS_DIR, skill);
  const targetPath = path.join(TARGET_DIR, skill);
  
  try {
    copyDir(skillPath, targetPath);
    console.log(`✅ ${skill}`);
    successCount++;
  } catch (error) {
    console.error(`❌ ${skill}: ${error.message}`);
    failCount++;
  }
});

console.log(`\n🎉 Installation complete: ${successCount} succeeded, ${failCount} failed`);

