import sharp from 'sharp';
import { Buffer } from 'node:buffer';
import { loadSiteRepository } from '../../../../../../lib/content/repository.mjs';
import { assetStem, listStaticAssetRoutes } from '../../../../../../lib/content/asset-routes.mjs';
import type { APIContext } from 'astro';

export async function getStaticPaths() {
  const repository = await loadSiteRepository({ publicOnly: true });
  return listStaticAssetRoutes(repository).filter(asset => asset.kind === 'project').flatMap(asset =>
    [480, 960, 1600].map(width => ({
      params: { slug: asset.slug, width: String(width), name: assetStem(asset.relativeSource) },
      props: { bytes: asset.bytes, width },
    })),
  );
}

export async function GET({ props }: APIContext) {
  const { bytes, width } = props as { bytes: Uint8Array; width: number };
  const output = await sharp(Buffer.from(bytes)).resize({ width, withoutEnlargement: true }).webp({ lossless: true, effort: 4 }).toBuffer();
  return new Response(new Uint8Array(output), { headers: { 'Content-Type': 'image/webp' } });
}
