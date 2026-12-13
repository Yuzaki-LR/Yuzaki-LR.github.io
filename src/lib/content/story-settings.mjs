// Both the local editor and the public introduction use the same scene model.
const pair = (en = '', zh = '') => ({ en, zh });
export const backdrops = { dawn: '晨曦', hospital: '实验室', life: '细胞', galaxies: '星系', horizon: '地平线' };
export const effects = { dawn: '鸟群', hospital: '迷宫', life: '生命游戏', galaxies: '粒子群', horizon: '星点连线', none: '无动画' };
export const sources = {
  profile: '个人资料', projects: '精选项目', publication: '已发表论文优先',
  interests: '研究方向', contact: '联系方式', custom: '自定义内容'
};

function scene(source, backdrop, seconds) {
  return { id: 'story-' + source, enabled: true, source, seconds, backdrop, effect: backdrop, avatar: source === 'profile' };
}
export const defaultStory = {
  enabled: true,
  label: pair('Meet me', '认识我'),
  slides: [
    scene('profile', 'dawn', 9), scene('projects', 'hospital', 13),
    scene('publication', 'life', 13), scene('interests', 'galaxies', 10), scene('contact', 'horizon', 7),
  ],
};

export function newStoryContent() {
  return { title: pair(), subtitle: pair(), body: pair(), items: [], action: pair(), href: '' };
}

function requireFields(obj, fields) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj) ||
      Object.keys(obj).length !== fields.length || fields.some(key => !Object.hasOwn(obj, key))) {
    throw new Error('动画介绍的字段不完整或含有未知设置。');
  }
}
function checkPair(value) {
  requireFields(value, ['en', 'zh']);
  if (typeof value.en !== 'string' || typeof value.zh !== 'string') throw new Error('请使用中英文文本。');
}
export function validStoryLink(href) {
  if (typeof href !== 'string') return false;
  if (!href) return true;
  if (/[\x00-\x20\\]/.test(href)) return false;
  if (/^mailto:[^?@#]+@[^?@#]+$/i.test(href)) return true;
  if (/^\/(?:[a-z0-9-]+\/)*(?:#[a-z0-9_-]+)?$/i.test(href)) return true;
  try {
    const target = new URL(href);
    return /^https:\/\//i.test(href) && target.protocol === 'https:' && !target.username && !target.password;
  } catch { return false; }
}
function checkLink(href) {
  if (!validStoryLink(href)) throw new Error('请填写 HTTPS 链接、mailto: 邮箱链接或站内路径（例如 /projects/）。');
}

export function assertStory(value) {
  requireFields(value, ['enabled', 'label', 'slides']);
  checkPair(value.label);
  if (typeof value.enabled !== 'boolean' || !Array.isArray(value.slides)) throw new Error('动画介绍设置无效。');
  const ids = new Set();
  for (const slide of value.slides) {
    const custom = slide?.source === 'custom';
    requireFields(slide, ['id','source','enabled','avatar','seconds','backdrop','effect', ...(custom ? ['content'] : [])]);
    if (typeof slide.id !== 'string' || !/^story-[a-z0-9-]{2,54}$/.test(slide.id) || ids.has(slide.id)) {
      throw new Error('动画场景标识无效或已重复。');
    }
    ids.add(slide.id);
    if (!Number.isInteger(slide.seconds) || slide.seconds < 1 || slide.seconds > 300) {
      throw new Error('每幕时长为 1 到 300 秒。');
    }
    if (typeof slide.enabled !== 'boolean' || typeof slide.avatar !== 'boolean' ||
        typeof slide.source !== 'string' || !Object.hasOwn(sources, slide.source) ||
        typeof slide.backdrop !== 'string' || !Object.hasOwn(backdrops, slide.backdrop) ||
        typeof slide.effect !== 'string' || !Object.hasOwn(effects, slide.effect)) {
      throw new Error('场景的内容来源、背景或动画设置无效。');
    }
    if (!custom) continue;
    const content = slide.content;
    requireFields(content, ['title','subtitle','body','items','action','href']);
    for (const key of ['title','subtitle','body','action']) checkPair(content[key]);
    checkLink(content.href);
    if (!Array.isArray(content.items)) throw new Error('场景列表无效。');
    for (const item of content.items) {
      requireFields(item, ['title','body','href']);
      checkPair(item.title);
      checkPair(item.body);
      checkLink(item.href);
    }
  }
  return value;
}

export function storyError(story) {
  if (!story?.enabled) return null;
  if (!story.label.en.trim() || !story.label.zh.trim()) return '请填写 Meet me 按钮的中英文文字。';
  if (!story.slides.some(slide => slide.enabled)) return '请至少显示一幕，或隐藏整个动画介绍。';
  for (const [i,slide] of story.slides.entries()) {
    if (!slide.enabled || slide.source !== 'custom') continue;
    const { title, body, items, href, action } = slide.content;
    const hasText = value => Boolean(value.en.trim() || value.zh.trim());
    const prefix = '动画介绍第 ' + (i+1) + ' 幕';
    if (!hasText(title) && !hasText(body) && !items.some(item => hasText(item.title) || hasText(item.body))) return prefix + '尚未填写内容。';
    if (Boolean(href) !== hasText(action)) return prefix + '的按钮文字和链接需要一起填写。';
    if (items.some(item => item.href && !hasText(item.title))) return prefix + '的列表链接缺少标题。';
  }
  return null;
}

function detail(site, projects, source, chinese) {
  const {profile} = site;
  switch (source) {
    case 'profile':
      return {
        title: profile.name, subtitle: [profile.degree,profile.institution].filter(Boolean).join(' · '),
        body: profile.intro,
      };
    case 'projects': {
      const selected = projects.filter(record => record.document.frontmatter.featured);
      if (!selected.length) return null;
      return {
        title: chinese ? '精选项目' : 'Selected projects',
        items: selected.map(({slug, document:{frontmatter:data}}) => ({
          title: data.shortTitle, body: data.methods.join(' · '), href: '/projects/' + slug + '/',
        })),
      };
    }
    case 'publication': {
      const entry = site.research.find(item => item.status === 'Published') ?? site.research[0];
      if (!entry) return null;
      const status = chinese ? ({
        Published: '已发表', 'Under review': '审稿中', 'Submitted manuscript — Under editorial review': '编辑审阅中'
      }[entry.status] ?? entry.status) : entry.status;
      return {
        title: entry.title, subtitle: entry.authorship,
        body: [entry.summary, status].filter(Boolean).join('\n\n'),
      };
    }
    case 'interests':
      if (!profile.interests.length && !site.about.currentDirection) return null;
      return { title: chinese ? '研究兴趣' : 'Research interests',
        body: [profile.interests.join(' · '), site.about.currentDirection].filter(Boolean).join('\n\n') };
    case 'contact':
      return {
        title: chinese ? '继续探索' : 'Keep exploring.',
        action: profile.email ? (chinese ? '邮件联系' : 'Get in touch') : (chinese ? '浏览项目' : 'Explore projects'),
        href: profile.email ? 'mailto:' + profile.email : '/projects/',
      };
  }
}

export function sceneContent(slide, {site, projects, siteZh = site, projectsZh = projects}) {
  if (slide.source === 'custom') return slide.content;
  const en = detail(site, projects, slide.source, false);
  if (!en) return null;
  const zh = detail(siteZh, projectsZh, slide.source, true) ?? en;
  const content = newStoryContent();
  for (const key of ['title','subtitle','body','action']) content[key] = pair(en[key], zh[key]);
  content.href = en.href || '';
  content.items = (en.items ?? []).map(item => {
    const translated = zh.items?.find(value => value.href === item.href) ?? item;
    return {title: pair(item.title,translated.title), body: pair(item.body,translated.body), href:item.href};
  });
  return content;
}

export function resolveStory({site, projects, siteZh = site, projectsZh = projects, chinese = false}) {
  const settings = site.story ?? defaultStory;
  const base = site.base || '/';
  const slides = [];
  const imageUrl = path => base + 'assets/site/' + path.slice('./site-images/'.length);
  const scale = site.media?.scale;
  const darkScale = site.media?.dark?.scale;
  const opacity = site.media?.opacity;
  const darkOpacity = site.media?.dark?.opacity;
  for (const slide of settings.slides) {
    if (!slide.enabled) continue;
    const content = sceneContent(slide, {site, projects, siteZh, projectsZh});
    if (!content) continue;
    const customImage = site.media?.story?.[slide.id];
    const nightImage = site.media?.dark?.story?.[slide.id];
    const image = customImage
      ? imageUrl(customImage)
      : base + 'images/experience/intro-' + slide.backdrop + '.webp';
    const photo = slide.avatar && site.profile.avatar.mode === 'image' ? site.profile.avatar.src : '';
    slides.push({
      id:slide.id, seconds:slide.seconds, effect:slide.effect, backdrop:slide.backdrop, image, photo, content,
      imageScale:scale?.story?.[slide.id] ?? 100, imageScaleDark:darkScale?.story?.[slide.id],
      photoScale:scale?.avatar ?? 100, photoScaleDark:darkScale?.avatar,
      imageOpacity:opacity?.story?.[slide.id] ?? 100, imageOpacityDark:darkOpacity?.story?.[slide.id],
      photoOpacity:opacity?.avatar ?? 100, photoOpacityDark:darkOpacity?.avatar,
      ...(nightImage && {imageDark:imageUrl(nightImage)}),
      ...(slide.avatar && site.profile.avatarDark && {photoDark:site.profile.avatarDark}),
    });
  }
  const language = chinese ? 'zh' : 'en';
  return {
    base, slides, chinese, name:site.profile.name,
    label: settings.label[language].trim() || defaultStory.label[language],
    enabled: settings.enabled && slides.length > 0,
    duration: slides.reduce((total, slide) => total + slide.seconds, 0),
  };
}
