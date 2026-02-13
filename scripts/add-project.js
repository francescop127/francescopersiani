import fs from 'fs';
import readline from 'readline';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  magenta: '\x1b[35m',
  red: '\x1b[31m'
};

const ask = (question) => new Promise(resolve => {
  rl.question(`${colors.cyan}${question}${colors.reset} `, resolve);
});

const banner = `
${colors.magenta}${colors.bright}
╔═══════════════════════════════════════╗
║   🐅 PROJECT HUNTER CLI v1.0 🐅      ║
║   Add new expeditions to portfolio    ║
╚═══════════════════════════════════════╝
${colors.reset}
`;

const colorOptions = `
${colors.yellow}Available colors:${colors.reset}
  • bg-electric-blue
  • bg-vibrant-cyan
  • bg-blaze-orange
  • bg-hot-pink
  • bg-acid-lime
`;

const categoryExamples = `
${colors.yellow}Category examples:${colors.reset}
  • AI / PRODUCTION
  • IDENTITY / MOTION
  • 3D / WEBGL
  • BRANDING / STRATEGY
`;

async function addProject() {
  console.clear();
  console.log(banner);
  
  try {
    const timestamp = Date.now().toString().slice(-6);
    const id = `p${timestamp}`;
    
    console.log(`${colors.bright}${colors.green}→ Project ID: ${id}${colors.reset}\n`);
    
    const title = (await ask('📌 TITLE (uppercase recommended):')).toUpperCase();
    
    console.log(categoryExamples);
    const category = (await ask('🏷️  CATEGORY:')).toUpperCase();
    
    const image = await ask('🖼️  IMAGE URL:');
    const video = await ask('🎬 VIDEO URL:');
    
    const description = await ask('📝 SHORT DESCRIPTION:');
    const fullDescription = await ask('📄 FULL DESCRIPTION:');
    
    const techInput = await ask('⚙️  TECH STACK (comma-separated):');
    const tech = techInput.split(',').map(t => t.trim());
    
    console.log(colorOptions);
    const color = await ask('🎨 COLOR CLASS:');
    
    const client = await ask('👤 CLIENT:');
    const year = await ask('📅 YEAR:');
    
    const project = {
      id,
      title,
      category,
      image,
      video,
      description,
      fullDescription,
      tech,
      color,
      client,
      year
    };
    
    const projectsPath = path.join(__dirname, '../data/projects.json');
    let projects = [];
    
    if (fs.existsSync(projectsPath)) {
      const data = fs.readFileSync(projectsPath, 'utf8');
      projects = JSON.parse(data);
    }
    
    projects.push(project);
    fs.writeFileSync(projectsPath, JSON.stringify(projects, null, 2), 'utf8');
    
    console.log(`\n${colors.green}${colors.bright}✅ PROJECT ADDED SUCCESSFULLY!${colors.reset}`);
    console.log(`\n${colors.cyan}Preview:${colors.reset}`);
    console.log(JSON.stringify(project, null, 2));
    console.log(`\n${colors.yellow}→ Restart dev server to see changes${colors.reset}\n`);
    
  } catch (error) {
    console.error(`${colors.red}❌ Error: ${error.message}${colors.reset}`);
  } finally {
    rl.close();
  }
}

addProject();
