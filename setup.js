import fs from 'fs';
import path from 'path';

const copyRecursiveSync = (src, dest) => {
  const exists = fs.existsSync(src);
  const stats = exists && fs.statSync(src);
  const isDirectory = exists && stats.isDirectory();

  if (isDirectory) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    fs.readdirSync(src).forEach((childItemName) => {
      copyRecursiveSync(
        path.join(src, childItemName),
        path.join(dest, childItemName)
      );
    });
  } else {
    fs.copyFileSync(src, dest);
  }
};

try {
  console.log('Migrating data files...');
  
  // Define source and destination directories
  const cDataSrc = path.join(process.cwd(), 'c language', 'src', 'data');
  const cppDataSrc = path.join(process.cwd(), 'cpp-document', 'src', 'data');
  const destDir = path.join(process.cwd(), 'client', 'src', 'data');

  if (!fs.existsSync(cDataSrc)) {
    console.error(`Source directory not found: ${cDataSrc}`);
    process.exit(1);
  }
  if (!fs.existsSync(cppDataSrc)) {
    console.error(`Source directory not found: ${cppDataSrc}`);
    process.exit(1);
  }

  // Copy C language data
  console.log(`Copying C data from ${cDataSrc} to ${destDir}...`);
  copyRecursiveSync(cDataSrc, destDir);

  // Copy C++ data
  console.log(`Copying C++ data from ${cppDataSrc} to ${destDir}...`);
  copyRecursiveSync(cppDataSrc, destDir);

  console.log('Data migration completed successfully!');
} catch (err) {
  console.error('Error during setup:', err);
}
