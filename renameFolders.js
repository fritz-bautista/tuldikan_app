const fs = require("fs");
const path = require("path");

// Root folder
const rootFolder = path.join(__dirname, "assets", "larawan");

// Read all items in the root folder
fs.readdirSync(rootFolder, { withFileTypes: true }).forEach((item) => {
  if (item.isDirectory()) {
    const oldPath = path.join(rootFolder, item.name);
    const newFolderName = item.name.toLowerCase();
    const newPath = path.join(rootFolder, newFolderName);

    // Only rename if different
    if (oldPath !== newPath) {
      fs.renameSync(oldPath, newPath);
      console.log(`Renamed folder: ${oldPath} → ${newPath}`);
    }
  }
});

console.log("All subfolders are now lowercase!");