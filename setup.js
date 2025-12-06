const { execSync } = require("child_process");
const path = require("path");

function run(cmd, cwd = process.cwd()) {
  console.log(`\n🚀 Running: ${cmd}`);
  execSync(cmd, { stdio: "inherit", cwd });
}

console.log("======================================");
console.log("   🔧 Setting up full environment");
console.log("======================================");

// 1. Install root (Electron) dependencies
run("npm install");

// 2. Install Vite/React renderer dependencies
run("npm install", path.join(__dirname, "renderer"));

// 3. Optional: Build the renderer
// Uncomment if you want automatic production build
// run("npm run build", path.join(__dirname, "renderer"));

// 4. Optional: Create folders
// run("mkdir dist");

// 5. Optional: Copy assets (example)
// run("cp -r assets dist");

console.log("\n✅ Setup complete!");
