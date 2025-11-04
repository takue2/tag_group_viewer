import { promises as fs } from 'fs';
import path from 'path';
import { Config } from '@/types/config';

let cachedConfig: Config | null = null;

export async function getConfig(): Promise<Config> {
  if (cachedConfig) {
    return cachedConfig;
  }

  try {
    const configPath = process.env.CONFIG_PATH || path.join(process.cwd(), 'config.json');
    const configFile = await fs.readFile(configPath, 'utf8');
    const config = JSON.parse(configFile) as Config;
    
    cachedConfig = config;
    return config;
  } catch (error) {
    console.error('Error loading config:', error);
    throw new Error('Failed to load configuration');
  }
}

export function clearConfigCache() {
  cachedConfig = null;
}