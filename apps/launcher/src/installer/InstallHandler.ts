// InstallHandler.ts - One-Click Installation Logic
import { invoke } from '@tauri-apps/api/core';
import { download } from '@tauri-apps/plugin-http';

interface ModItem {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  downloadUrl: string;
  category: 'mod' | 'resource-pack' | 'shader';
  compatibility: {
    version: string;
    fabric: boolean;
    material?: boolean;
  };
}

interface InstallResult {
  success: boolean;
  message: string;
  installedPath?: string;
}

export async function installMod(item: ModItem): Promise<InstallResult> {
  try {
    // Step 1: Check Minecraft installation
    const mcPath = await invoke<string>('detect_minecraft_path');
    
    // Step 2: Download file
    const downloadUrl = `${getApiBaseUrl()}${item.downloadUrl}`;
    const tempPath = await download(downloadUrl, {
      dir: await invoke<string>('get_temp_dir')
    });
    
    // Step 3: Check compatibility
    const isCompatible = await checkCompatibility(item, mcPath);
    if (!isCompatible) {
      return { success: false, message: 'Incompatible with current Minecraft version' };
    }
    
    // Step 4: Extract and move to correct directory
    const targetDir = getTargetDirectory(item.category, mcPath);
    await invoke('extract_and_move', {
      sourcePath: tempPath,
      targetPath: targetDir
    });
    
    // Step 5: Cleanup temp files
    await invoke('cleanup_temp', { path: tempPath });
    
    return { 
      success: true, 
      message: `${item.title} installed successfully`,
      installedPath: `${targetDir}/${item.title}.jar`
    };
    
  } catch (error) {
    return { success: false, message: `Installation failed: ${error}` };
  }
}

function getTargetDirectory(category: string, mcPath: string): string {
  const targetMaps: Record<string, string> = {
    'mod': `${mcPath}/mods`,
    'resource-pack': `${mcPath}/resourcepacks`,
    'shader': `${mcPath}/shaderpacks`
  };
  return targetMaps[category] || `${mcPath}/mods`;
}

function getApiBaseUrl(): string {
  return 'http://localhost:3001/api';
}

async function checkCompatibility(item: ModItem, mcPath: string): Promise<boolean> {
  const currentVersion = await invoke<string>('get_minecraft_version', { path: mcPath });
  return item.compatibility.version === currentVersion;
}