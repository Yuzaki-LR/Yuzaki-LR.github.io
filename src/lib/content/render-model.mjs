import { homeContent } from './home-sections.mjs';
import { toPublicAssetHref, toResponsiveAssetHref } from './asset-routes.mjs';
import { parseImageBlock } from './image-block.mjs';
export function withBase(base, href = '/') { const root = !base || base === '/' ? '/' : `/${base.replace(/^\/+|\/+$/g, '')}/`; return href === '/' ? root : `${root}${href.replace(/^\//, '')}`; }
export function internalHref(base, href) { return typeof href === 'string' && href.startsWith('/') ? withBase(base, href) : href; }
function publicLinks(links) {
  return [
    ['GitHub', links.github], ['LinkedIn', links.linkedin], ['Google Scholar', links.googleScholar], ['ORCID', links.orcid],
    ...(links.custom ?? []).map(({ label, href }) => [label, href]),
  ].filter(([, href]) => typeof href === 'string' && href.length).map(([label, href]) => ({ label, href }));
}
// Independent of file selection: a shared image can have a different night scale.
export function imageScaleStyle(day = 100, night = day) {
  if (day === 100 && night === 100) return undefined;
  return `--zoom-light:${day / 100};--zoom-dark:${night / 100}`;
}

// The backdrop has its own CSS defaults. In particular, an explicit 100% (or
// 0%) must not be treated as an omitted value, even when both themes share it.
export function imageOpacityStyle(day, night) {
  const values = [];
  if (day != null) values.push('--opacity-light:' + day / 100);
  if (night != null) values.push('--opacity-dark:' + night / 100);
  return values.join(';') || undefined;
}
export function imageStyle(scale, scaleDark, opacity, opacityDark) {
  return [imageScaleStyle(scale, scaleDark), imageOpacityStyle(opacity, opacityDark)]
    .filter(Boolean).join(';') || undefined;
}

// A single shared cover by default. When overridden, each preview and its
// full-resolution link stay together as one theme-specific element.
export function projectCovers(project, base) {
  if (!project) return [];
  const { slug, sections, frontmatter: data } = project;
  const images = sections.filter(section => !section.hidden)
    .flatMap(section => section.blocks)
    .filter(block => !block.hidden && block.type === 'image')
    .map(block => parseImageBlock(block.markdown)).filter(Boolean);
  const covers = [];
  function add(relativeSource, theme) {
    if (!relativeSource) return;
    const image = images.find(item => item.source === relativeSource);
    const asset = { slug, relativeSource, base };
    covers.push({
      theme,
      opacity: data.thumbnailOpacity ?? 100,
      opacityDark: data.thumbnailOpacityDark ?? data.thumbnailOpacity ?? 100,
      src: toResponsiveAssetHref({ ...asset, width: 480 }),
      href: toPublicAssetHref({ ...asset, kind: 'project' }),
      alt: image?.alt && image.alt !== 'Image' ? image.alt : image?.caption ?? data.shortTitle,
    });
  }
  add(data.thumbnail ?? images[0]?.source, data.thumbnailDark ? 'light' : undefined);
  add(data.thumbnailDark, 'dark');
  return covers;
}
// An independent daytime upload replaces the whole fallback pair. A night-only
// override instead keeps the preset or project cover in the daytime.
function entryCovers(entry, base, defaults, projectData) {
  function uploaded(relativeSource) {
    const src = toPublicAssetHref({ kind: 'site', relativeSource, base });
    return { src, href:src, alt:typeof entry.title === 'string' ? entry.title : '' };
  }
  const light = entry.image ? uploaded(entry.image) : defaults.find(cover => cover.theme !== 'dark');
  const dark = entry.imageDark ? uploaded(entry.imageDark)
    : entry.image ? undefined : defaults.find(cover => cover.theme === 'dark');
  const scale = entry.imageScale ?? (entry.image ? 100 : projectData?.thumbnailScale ?? 100);
  const scaleDark = entry.imageScaleDark ?? entry.imageScale
    ?? (entry.image || entry.imageDark ? scale : projectData?.thumbnailScaleDark ?? scale);
  const opacity = entry.imageOpacity ?? light?.opacity ?? 100;
  const opacityDark = entry.imageOpacityDark ?? entry.imageOpacity ?? (dark ?? light)?.opacityDark ?? 100;
  const covers = [];
  const settings = {scale, scaleDark, opacity, opacityDark};
  if (light) covers.push({ ...light, theme:dark ? 'light' : undefined, ...settings, art:!!light.art });
  if (dark) covers.push({ ...dark, theme:'dark', ...settings, art:!!dark.art });
  return covers;
}

export function experienceCovers(item, base = '/') {
  const src = withBase(base, 'assets/experience-' + item.icon + '.svg');
  return entryCovers(item, base, [{src, href:src, alt:''}]);
}

export function researchCovers(entry, relatedProject, base = '/', chinese = false) {
  const defaults = entry.image ? [] : projectCovers(relatedProject, base);
  if (!defaults.length && entry.slug === 'more-electric-aircraft') {
    const src = withBase(base, 'assets/aircraft.svg');
    defaults.push({src, href:src, art:true, alt:chinese ? '飞机电力系统示意插图' : 'Aircraft power systems illustration'});
  }
  return entryCovers(entry, base, defaults, relatedProject?.frontmatter);
}

export function toPublicSiteModel(repository, { base = '/' } = {}) {
  const { site, about } = repository;
  const directionBlock = about.sections.filter(section => !section.hidden).flatMap((section) => section.blocks).find((block) => block.type === 'paragraph' && !block.hidden);
  const currentDirection = directionBlock?.markdown ?? '';
  const {experience, education, awards} = homeContent(site.home,site);
  return {
    home: site.home, story: site.story, media: site.media,
    experienceAnchor: experience.length ? 'experience' : education.length ? 'education' : awards.length ? 'awards' : undefined,
    profile: {
      name: site.name, degree: site.degree ?? null, institution: site.institution ?? null,
      email: site.email ?? null, intro: site.intro, interests: site.interests,
      avatar: site.avatar.mode === 'image' ? { ...site.avatar, src: toPublicAssetHref({ kind: 'site', relativeSource: site.avatar.src, base }) } : site.avatar,
      avatarStyle: imageStyle(site.media?.scale?.avatar, site.media?.dark?.scale?.avatar,
        site.media?.opacity?.avatar, site.media?.dark?.opacity?.avatar),
      avatarDark: site.media?.dark?.avatar ? toPublicAssetHref({ kind: 'site', relativeSource: site.media.dark.avatar, base }) : undefined,
      links: publicLinks(site.links),
    },
    navigation: site.navigation.map((item) => ({ ...item, href: withBase(base, item.href) })),
    base: withBase(base),
    theme: { ...site.theme, focus: site.theme.focus ?? site.theme.accent },
    about: { currentDirection, directionAlign:directionBlock?.align },
    research: repository.research.map(({ slug, document }) => ({ slug, ...document.frontmatter })),
  };
}
