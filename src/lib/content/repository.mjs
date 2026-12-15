import { createHash } from 'node:crypto';
import * as nodeFs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseSiteYaml, projectThumbnailSources, siteImageSources } from './bundle.mjs';
import { parsePageFile } from './page-file.mjs';
import { parseProjectFile } from './project-file.mjs';
import { parseResearchFile } from './research-file.mjs';
import { validatePage, validateProject, validateResearch, validateSite } from './schema.mjs';
import { parseAssetName } from './asset-routes.mjs';
import { parseImageBlock } from './image-block.mjs';
import { isPublicProject } from './home-sections.mjs';

const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const slugPattern = /^[a-z][a-z0-9-]{0,62}$/;
const moduleContentRoot = fileURLToPath(new URL('../../content/', import.meta.url));
async function defaultContentRoot(io) {
  if (process.env.NODE_ENV === 'test' && process.env.TEST_SITE_CONTENT_ROOT) return path.resolve(process.env.TEST_SITE_CONTENT_ROOT);
  try { if ((await io.stat(moduleContentRoot)).isDirectory()) return moduleContentRoot; } catch { /* Astro prerender bundles this module outside src. */ }
  return path.resolve(process.cwd(), 'src/content');
}

function fail(message) { throw new Error(message); }
async function realDirectory(value, message, io) {
  const resolved = await io.realpath(value);
  const stat = await io.lstat(resolved);
  if (!stat.isDirectory() || stat.isSymbolicLink()) fail(message);
  return resolved;
}
function contained(root, target) {
  const relative = path.relative(root, target);
  return relative && !relative.startsWith('..') && !path.isAbsolute(relative);
}
async function regularFile(root, relative, message, io) {
  const target = path.resolve(root, ...relative.split('/'));
  if (!contained(root, target)) fail(message);
  let resolved;
  try { resolved = await io.realpath(target); } catch { fail(message); }
  if (!contained(root, resolved)) fail(message);
  const stat = await io.lstat(resolved);
  if (!stat.isFile() || stat.isSymbolicLink()) fail(message);
  return resolved;
}
export function projectImageSources(document) {
  const sources = document.sections.flatMap((section) => section.blocks)
    .filter((block) => block.type === 'image')
    .map((block) => parseImageBlock(block.markdown)?.source);
  sources.push(...projectThumbnailSources(document.frontmatter));
  return new Set(sources);
}
async function loadProjectImages(root, slug, document, io) {
  const images = [];
  for (const source of projectImageSources(document)) {
    let name;
    try { name = parseAssetName(source); } catch { fail('project image must be a content-local PNG'); }
    const sourcePath = await regularFile(root, `projects/${slug}/images/${name}`, 'project image escapes content root', io);
    const bytes = await io.readFile(sourcePath);
    if (!bytes.subarray(0, pngSignature.length).equals(pngSignature)) fail('project image is not a PNG');
    images.push({ kind: 'project', slug, name, relativeSource: source, sourcePath, bytes, sha256: createHash('sha256').update(bytes).digest('hex') });
  }
  return images;
}
async function loadProjectRecords(root, io, publicOnly) {
  const directory = path.join(root, 'projects');
  try { await io.lstat(directory); } catch { return []; }
  const records = [];
  for (const entry of await io.readdir(directory, { withFileTypes: true })) {
    if (!entry.isDirectory() || !slugPattern.test(entry.name)) continue;
    const sourcePath = await regularFile(root, `projects/${entry.name}/index.md`, 'project record is invalid', io);
    const document = parseProjectFile(await io.readFile(sourcePath, 'utf8'));
    document.slug = entry.name;
    validateProject(document);
    // Keep archived projects available to the local editor, including their original images.
    if (publicOnly && !isPublicProject(document)) continue;
    records.push({ slug: entry.name, document, sourcePath, images: await loadProjectImages(root, entry.name, document, io) });
  }
  return records.sort((a, b) => a.document.frontmatter.order - b.document.frontmatter.order);
}
export async function loadProjects({ contentRoot, io = nodeFs, publicOnly = false } = {}) {
  contentRoot ??= await defaultContentRoot(io);
  const root = await realDirectory(contentRoot instanceof URL ? contentRoot : contentRoot, 'content root is invalid', io);
  return (await loadProjectRecords(root, io, publicOnly)).map(({ document }) => document);
}
async function loadResearch(root, io) {
  const directory = path.join(root, 'research');
  const records = [];
  try {
    for (const entry of await io.readdir(directory, { withFileTypes: true })) {
      if (!entry.isFile() || !entry.name.endsWith('.md') || !slugPattern.test(entry.name.slice(0, -3))) fail('research layout is invalid');
      const slug = entry.name.slice(0, -3);
      const sourcePath = await regularFile(root, `research/${entry.name}`, 'research record is invalid', io);
      const document = parseResearchFile(await io.readFile(sourcePath, 'utf8'));
      validateResearch(document);
      records.push({ slug, document, sourcePath });
    }
  } catch (error) { if (error?.code === 'ENOENT') return []; throw error; }
  return records.sort((a, b) => a.document.frontmatter.order - b.document.frontmatter.order);
}
export async function computeRepositoryManifest(repositoryRoot, { io = nodeFs } = {}) {
  const root = await realDirectory(repositoryRoot, 'repository root is invalid', io);
  const files = [];
  async function visit(directory) {
    for (const entry of await io.readdir(directory, { withFileTypes: true })) {
      const target = path.join(directory, entry.name);
      if (entry.isDirectory()) await visit(target);
      else if (entry.isFile()) {
        const resolved = await io.realpath(target);
        if (!contained(root, resolved)) fail('repository file escapes root');
        files.push(path.relative(root, resolved).replace(/\\/g, '/'));
      } else fail('repository contains unsupported entry');
    }
  }
  await visit(root); files.sort();
  const hash = createHash('sha256');
  for (const file of files) { hash.update(file); hash.update('\0'); hash.update(await io.readFile(path.join(root, ...file.split('/')))); hash.update('\0'); }
  return { hash: hash.digest('hex'), files };
}
export async function loadSiteRepository({ contentRoot, io = nodeFs, publicOnly = false } = {}) {
  contentRoot ??= await defaultContentRoot(io);
  const root = await realDirectory(contentRoot instanceof URL ? contentRoot : contentRoot, 'content root is invalid', io);
  const sitePath = await regularFile(root, 'site.yml', 'site configuration is invalid', io);
  const aboutPath = await regularFile(root, 'pages/about.md', 'about page is invalid', io);
  const site = parseSiteYaml(await io.readFile(sitePath, 'utf8'));
  validateSite(site);
  const about = parsePageFile(await io.readFile(aboutPath, 'utf8'));
  validatePage(about);
  const [projects, research, manifest] = await Promise.all([loadProjectRecords(root, io, publicOnly), loadResearch(root, io), computeRepositoryManifest(root, { io })]);
  const images = projects.flatMap((project) => project.images);
  for (const source of siteImageSources(site, research)) {
    const label = source === site.avatar.src || source === site.media?.dark?.avatar ? 'site avatar' : 'site background';
    let name;
    try { name = parseAssetName(source, 'site'); } catch { fail(label + ' must be a content-local PNG'); }
    const sourcePath = await regularFile(root, `site-images/${name}`, label + ' escapes content root', io);
    const bytes = await io.readFile(sourcePath);
    if (!bytes.subarray(0, pngSignature.length).equals(pngSignature)) fail(label + ' is not a PNG');
    images.push({ kind: 'site', name, relativeSource: source, sourcePath, bytes, sha256: createHash('sha256').update(bytes).digest('hex') });
  }
  return { root, site, about, projects, research, images, manifest };
}
