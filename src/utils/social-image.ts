import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import sharp from 'sharp';

/**
 * Renders a 1200px-wide JPEG link preview from the `thumbnail` of a content
 * entry. Only the first frame of animated sources is used: Astro's image
 * service would otherwise stack every frame vertically when converting to JPEG.
 *
 * The source path is read from the entry's frontmatter rather than from an
 * import glob, so that unused images are never pulled into the build.
 */
export async function renderSocialImage(entryFilePath: string): Promise<Response> {
    const entryPath = resolve(process.cwd(), entryFilePath);
    const source = await readFile(entryPath, 'utf-8');
    const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
    const thumbnail = frontmatter.match(/^thumbnail:\s*['"]?([^'"\r\n]+?)['"]?\s*$/m)?.[1];
    if (!thumbnail) {
        throw new Error(`No thumbnail in the frontmatter of ${entryFilePath}`);
    }

    const jpeg = await sharp(resolve(dirname(entryPath), thumbnail), { page: 0 })
        .resize({ width: 1200, withoutEnlargement: true })
        .flatten({ background: '#0c1117' })
        .jpeg({ quality: 82, mozjpeg: true })
        .toBuffer();

    return new Response(new Uint8Array(jpeg), { headers: { 'Content-Type': 'image/jpeg' } });
}
