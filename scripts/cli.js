#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const args = process.argv.slice(2);
const command = args[0];
const skillName = args[1];
const isGlobal = args.includes('--global');

const SKILLS_DIR = path.join(__dirname, '..', 'skills');
const TARGET_DIR = isGlobal 
  ? path.join(process.env.HOME || process.env.USERPROFILE, '.augment', 'skills')
  : path.join(process.cwd(), '.augment', 'skills');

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

function installSkill(name) {
  const skillPath = path.join(SKILLS_DIR, name);
  
  if (!fs.existsSync(skillPath)) {
    console.error(`❌ Skill "${name}" not found`);
    process.exit(1);
  }
  
  const targetPath = path.join(TARGET_DIR, name);
  
  try {
    copyDir(skillPath, targetPath);
    console.log(`✅ Installed "${name}" to ${isGlobal ? 'global' : 'workspace'}`);
  } catch (error) {
    console.error(`❌ Failed to install "${name}":`, error.message);
    process.exit(1);
  }
}

function listSkills() {
  const skills = fs.readdirSync(SKILLS_DIR);
  console.log('\n📦 Available skills:\n');
  skills.forEach(skill => {
    const skillMd = path.join(SKILLS_DIR, skill, 'SKILL.md');
    if (fs.existsSync(skillMd)) {
      const content = fs.readFileSync(skillMd, 'utf-8');
      const match = content.match(/description:\s*(.+)/);
      const desc = match ? match[1] : 'No description';
      console.log(`  • ${skill}`);
      console.log(`    ${desc}\n`);
    }
  });
}

function showHelp() {
  console.log(`
Usage: augment-skill <command> [options]

Commands:
  install <skill-name>  Install a skill
  list                  List all available skills
  help                  Show this help message

Options:
  --global              Install to user directory (~/.augment/skills)
                        Default: Install to current workspace (.augment/skills)

Examples:
  augment-skill install accessibility-checker
  augment-skill install rag-standards --global
  augment-skill list
  `);
}

switch (command) {
  case 'install':
    if (!skillName) {
      console.error('❌ Please specify a skill name');
      showHelp();
      process.exit(1);
    }
    installSkill(skillName);
    break;
  
  case 'list':
    listSkills();
    break;
  
  case 'help':
  default:
    showHelp();
    break;
}

