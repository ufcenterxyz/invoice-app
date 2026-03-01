import { unlink } from 'fs/promises';
import path from 'path';

export async function deleteFile(filePath: string | null): Promise<void> {
  if (!filePath) return;
  
  try {
    const trimmedPath = filePath.trim();
    const relativePath = trimmedPath.startsWith('/') ? trimmedPath.slice(1) : trimmedPath;
    const normalizedPath = path.normalize(relativePath);
    const publicRoot = path.resolve(process.cwd(), 'public');
    const fullPath = path.resolve(publicRoot, normalizedPath);

    if (!fullPath.startsWith(`${publicRoot}${path.sep}`)) {
      return;
    }

    await unlink(fullPath);
  } catch (error) {
    console.error('Error deleting file:', error);
  }
}

export async function deleteCompanyFiles(logo: string | null, stamp: string | null): Promise<void> {
  await Promise.all([
    deleteFile(logo),
    deleteFile(stamp)
  ]);
}
