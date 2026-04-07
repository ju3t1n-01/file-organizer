import fs from 'fs-extra';
import path from 'path';
import { glob } from 'glob';

export async function organizeFiles(directory: string, config: any, dryRun: boolean = true) {
  const results = { moved: 0, errors: 0 };

  try {
    const files = await glob('**/*', { cwd: directory, nodir: true });

    for (const file of files) {
      const filePath = path.join(directory, file);
      const ext = path.extname(file).toLowerCase();
      
      let destination = await getDestination(ext, config);
      
      if (destination) {
        const destPath = path.join(directory, destination, path.basename(file));
        
        if (!dryRun) {
          await fs.ensureDir(path.dirname(destPath));
          await fs.move(filePath, destPath, { overwrite: false });
        }
        
        results.moved++;
      }
    }
  } catch (error) {
    results.errors++;
  }

  return results;
}

async function getDestination(ext: string, config: any): Promise<string | null> {
  const rules: any = {
    '.jpg': 'Images',
    '.jpeg': 'Images',
    '.png': 'Images',
    '.gif': 'Images',
    '.pdf': 'Documents',
    '.doc': 'Documents',
    '.docx': 'Documents',
    '.txt': 'Documents',
    '.mp4': 'Videos',
    '.avi': 'Videos',
    '.mov': 'Videos',
    '.mp3': 'Music',
    '.wav': 'Music',
    '.flac': 'Music',
    '.zip': 'Archives',
    '.rar': 'Archives',
    '.7z': 'Archives'
  };

  return rules[ext] || null;
}
