import { zh } from './locale.mjs';
import { parseImageBlock } from './image-block.mjs';

// Keep each explanation attached to its image when the author reorders it.
export function hasFigureParagraphs(slug) {
  return slug === 'future-ocean-habitat';
}

// The editor, the preview and Astro all use the same list of translatable fields.
// IDs survive reordering. The English source is kept with an override to detect edits.
export function translationFields(draft) {
  const fields = [];
  const saved = draft.site.translations ?? {};
  let group = 'profile', groupTitle = '个人资料';
  const add = (id, label, object, property, options = {}) => {
    const source = object?.[property];
    if (typeof source !== 'string') return;
    const key = group + ':' + id;
    const stored = saved[key];
    const fallback = zh(source);
    // A changed source is a review reminder, not a reason to hide a saved translation.
    const savedText = stored?.zh?.trim() ? stored.zh : '';
    const pending = Boolean(savedText && stored.en !== source);
    const native = fallback !== source || /[\u4e00-\u9fff]/u.test(source);
    const value = savedText || (native ? fallback : '');
    fields.push({
      key, label, group, groupTitle, source, value, pending,
      missing: !value && Boolean(source.trim()), readonly: Boolean(options.readonly),
      text: value || fallback,
      assign: options.assign ?? (text => { object[property] = text; }),
    });
  };
  const site = draft.site;
  for (const [key,label] of [['name','姓名'],['degree','学位'],['institution','院校'],['intro','个人简介']]) add(key,label,site,key);
  if (site.avatar.mode === 'image') add('avatar','照片说明',site.avatar,'alt');
  site.interests.forEach((_,i) => add('interest:'+i,'研究兴趣 '+(i+1),site.interests,i));
  site.links.custom?.forEach((link,i) => add('link:'+i,'链接名称 '+(i+1),link,'label'));
  function documentFields(doc) {
    for (const section of doc.sections) {
      add(section.id+':title','章节标题',section,'title',{readonly:section.kind==='contribution'});
      for (const block of section.blocks) {
        if (block.type === 'advanced') continue;
        if (block.type !== 'image') {
          add(block.id+':body', section.title+' · 正文', block, 'markdown');
          continue;
        }
        const parts = parseImageBlock(block.markdown);
        if (!parts) continue;
        parts.caption ??= '';
        for (const [part,label] of [['alt','图片描述'],['caption','图注']]) {
          add(block.id+':'+part, section.title+' · '+label, parts, part, {
            assign(text) {
              if (part === 'alt' && /[\]\r\n]/.test(text)) throw new Error('图片描述不能包含换行或右方括号');
              parts[part] = text;
              block.markdown = '!['+parts.alt+']('+parts.source+')'+(parts.caption ? '\n'+parts.caption : '');
            },
          });
        }
      }
    }
  }
  group = 'about'; groupTitle = '首页正文';
  documentFields(draft.about);
  for (const [collection, prefix] of [['research','论文'],['projects','项目']]) {
    for (const {slug,document} of draft[collection] ?? []) {
      const data = document.frontmatter;
      group = collection+':'+slug;
      groupTitle = prefix+' · '+(data.shortTitle || data.title);
      for (const [key,label] of [['title','标题'],['shortTitle','短标题'],['category','分类'],['role','我的职责'],['summary','摘要'],['authorship','作者身份'],['date','日期'],['venue','期刊和卷期']]) {
        add(key,label,data,key);
      }
      data.methods?.forEach((_,i) => add('method:'+i,'方法 '+(i+1),data.methods,i));
      data.scope?.forEach((_,i) => add('scope:'+i,'研究范围 '+(i+1),data.scope,i));
      if (data.download?.url) {
        add('button','下载按钮',data.download,'label');
        add('instructions','运行说明',data.download,'instructions');
      }
      documentFields(document);
    }
  }
  return fields;
}

export function localizeDraft({site, about, projects, research}) {
  const translated = structuredClone({
    site, about,
    projects: projects.map(({slug, document}) => ({slug, document})),
    research: research.map(({slug, document, hidden}) => ({slug, document, hidden})),
  });
  for (const field of translationFields(translated)) field.assign(field.text);
  return translated;
}

export function editTranslation(state, action) {
  const draft = structuredClone(state);
  const field = translationFields(draft).find(entry => entry.key === action.key);
  if (!field || typeof action.value !== 'string') throw new Error('没有找到相应的翻译字段');
  if (action.language === 'en') {
    if (field.readonly) throw new Error('团队贡献标题不可修改');
    field.assign(action.value);
  } else if (action.language === 'zh') {
    if (action.key.endsWith(':alt') && /[\]\r\n]/.test(action.value)) throw new Error('图片描述不能包含换行或右方括号');
    const translations = draft.site.translations ??= {};
    if (action.value.trim()) translations[field.key] = {en:field.source, zh:action.value};
    else delete translations[field.key];
  } else throw new Error('语言无效');
  return draft;
}

export function maintainTranslations(previous, next, action) {
  if (!['field/set','translation/set','item/add','item/copy','item/remove','item/move','project/confirm-slug-change','project/confirm-kind-change','project/confirm-remove','avatar/transition'].includes(action.type)) return next;
  const old = translationFields(previous);
  const changes = new Map();
  for (const field of old) {
    const key = action.type === 'project/confirm-slug-change' && field.group === 'projects:'+action.slug
      ? field.key.replace(field.group+':', 'projects:'+previous.pendingSlugChange.candidate+':')
      : field.key;
    changes.set(key,field);
  }
  const keep = {};
  for (const field of translationFields(next)) {
    const before = changes.get(field.key);
    let prior = before && previous.site.translations?.[before.key];
    if (action.type === 'translation/set' && action.language === 'zh' && field.key === action.key) {
      prior = next.site.translations?.[field.key];
    } else if (before && before.source !== field.source) {
      if (action.type.startsWith('item/') && field.group === 'profile') {
        const moved = old.find(f => f.group === field.group && f.source === field.source && f.key.split(':')[1] === field.key.split(':')[1]);
        prior = moved && previous.site.translations?.[moved.key];
      } else if (zh(field.source) !== field.source && !prior) {
        prior = undefined;
      } else if (before.value && !prior) {
        prior = {en:before.source,zh:before.value};
      }
    }
    if (prior) keep[field.key] = prior;
  }
  if (!previous.site.translations && !next.site.translations && !Object.keys(keep).length) return next;
  const site = {...next.site};
  if (Object.keys(keep).length) site.translations = keep;
  else delete site.translations;
  return {...next,site};
}
