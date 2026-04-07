import fs from 'fs-extra';
import path from 'path';
import { homedir } from 'os';

export async function loadConfig() {
  const configDir = path.join(homedir(), '.file-organizer');
  const configFile = path.join(configDir, 'rules.json');

  await fs.ensureDir(configDir);

  if (!await fs.pathExists(configFile)) {
    const defaultConfig = { rules: [] };
    await fs.writeJson(configFile, defaultConfig, { spaces: 2 });
  }

  return await fs.readJson(configFile);
}
