const pair = (en, zh = '') => ({ en, zh });

export function isPublicProject(document) {
  return document.frontmatter.status !== 'archived';
}

export const defaultTitles = {
  news: pair('News','近况'), publications: pair('Publications','已发表论文'),
  manuscripts: pair('Manuscripts','研究稿件'), experience: pair('Experience','经历'),
  education: pair('Education','教育背景'), awards: pair('Awards','奖项'),
  projects: pair('Selected Projects','精选项目'), skills: pair('Technical skills','技术技能'),
};
export function sectionTitle(home, key, chinese = false) {
  const lang = chinese ? 'zh' : 'en';
  return home?.titles?.[key]?.[lang]?.trim() || defaultTitles[key][lang];
}

export const homeFields = {
  news: { text: '动态正文', date: '显示日期', linkText: '正文中要加链接的文字' },
  experience: { title: '经历名称', date: '起止时间', role: '身份与机构', description: '导师或工作内容' },
  education: { institution: '学校名称', degree: '学位与专业', date: '就读或预计毕业时间' },
  awards: { title: '奖项名称', description: '获奖说明' },
  skills: { title: '技能类别', description: '技能与工具' },
};

export const homeLabels = {
  news: '近况', experience: '经历', education: '教育背景', awards: '奖项', skills: '技术技能',
};

export function newHomeEntry(panel) {
  const entry = Object.fromEntries(Object.keys(homeFields[panel]).map(key => [key, pair('')]));
  return {
    ...entry, hidden: false,
    ...(panel === 'news' ? { href: '' } : {}),
    ...(panel === 'experience' ? { icon: 'research' } : {}),
    ...(panel === 'education' ? { useProfile: false } : {}),
  };
}

// Existing sites can keep their original content until an entry is edited.
export const defaultHome = {
  news: [
    {
      hidden: false, date: pair('Oct. 2026', '2026 年 10 月'),
      text: pair('Our review of more-electric aircraft power systems was published in Aerospace.', '我们关于多电飞机电力系统的综述已发表于 Aerospace。'),
      linkText: pair('more-electric aircraft power systems', '多电飞机电力系统'),
      href: '/research/more-electric-aircraft/',
    },
    {
      hidden: false, date: pair('Jun. 2026', '2026 年 6 月'),
      text: pair('I began undergraduate research with Dr Le Zhang on text-guided lesion localisation in chest CT.', '我开始在 Le Zhang 博士的指导下研究文本引导的胸部 CT 病灶定位。'),
      linkText: pair('text-guided lesion localisation in chest CT', '文本引导的胸部 CT 病灶定位'),
      href: '/research/',
    },
  ],
  experience: [
    {
      hidden: false, icon: 'research',
      title: pair('Text-guided 3D medical imaging', '文本引导的三维医学影像研究'),
      date: pair('Jun 2026 – Nov 2026', '2026.06 – 2026.11'),
      role: pair('Undergraduate researcher, University of Birmingham', '伯明翰大学本科生研究员'),
      description: pair('Supervisor · Dr Le Zhang', '指导老师 · Le Zhang 博士'),
    },
    {
      hidden: false, icon: 'lidar',
      title: pair('LiDAR-based 3D perception for embodied AI systems', '面向具身智能系统的激光雷达三维感知'),
      date: pair('Jul 2025 – Sep 2025', '2025.07 – 2025.09'),
      role: pair('Undergraduate research assistant, UESTC · Chengdu, China', '电子科技大学本科生科研助理 · 中国成都'),
      description: pair('LiDAR data acquisition, point cloud preprocessing with Open3D and MATLAB, and ROS integration.', '激光雷达数据采集、基于 Open3D 与 MATLAB 的点云预处理，以及 ROS 通信集成。'),
    },
    {
      hidden: false, icon: 'aircraft',
      title: pair('More-electric aircraft power systems', '多电飞机电力系统研究'),
      date: pair('Nov 2024 – Jan 2026', '2024.11 – 2026.01'),
      role: pair('Lead researcher and first author, University of Birmingham', '伯明翰大学 · 研究负责人、第一作者'),
      description: pair('Supervisor · Dr Xingchao Han', '指导老师 · Xingchao Han 博士'),
    },
  ],
  education: [{
    ...newHomeEntry('education'), useProfile: true,
    date: pair('Expected Jun 2027', '预计 2027 年 6 月毕业'),
  }],
  awards: [{
    hidden: false, title: pair('Institution of Electrical Engineers (IEE) Prize', '英国电气工程师学会（IEE）奖'),
    description: pair('Highest second-year mark in the BEng Electronic and Electrical Engineering programme.', '电子与电气工程本科专业第二学年成绩第一。'),
  }],
  skills: [
    { title: pair('Programming', '编程语言'), description: pair('Python, C/C++, MATLAB'), hidden: false },
    { title: pair('AI & robotics', '人工智能与机器人'), description: pair('PyTorch, MONAI, ROS / ROS 2, Open3D'), hidden: false },
    { title: pair('Modelling & simulation', '建模与仿真'), description: pair('MATLAB/Simulink, COMSOL, Multisim, SolidWorks, MagicDraw (SysML)'), hidden: false },
    { title: pair('Tools', '其他工具'), description: pair('Git, QGIS, Origin, LaTeX'), hidden: false },
  ],
};

const panels = Object.keys(homeFields);
const icons = new Set(['research', 'lidar', 'aircraft']);
const text = value => typeof value === 'string' && value.length <= 12000;
function hasKeys(value, keys, optional = []) {
  return !!value && typeof value === 'object' && !Array.isArray(value)
    && keys.every(key => Object.hasOwn(value, key))
    && Object.keys(value).every(key => keys.includes(key) || optional.includes(key));
}

export const entryImageFields = ['image','imageDark','imageScale','imageScaleDark','imageOpacity','imageOpacityDark'];
export function validateMediaOpacity(value) {
  if (!Number.isInteger(value) || value < 0 || value > 100) throw new Error('图片不透明度必须为 0–100% 的整数');
}
export function validateEntryImages(entry) {
  for (const src of [entry.image, entry.imageDark]) {
    if (src !== undefined && (typeof src !== 'string' || !/^\.\/site-images\/[a-zA-Z0-9][a-zA-Z0-9_-]*\.png$/.test(src))) {
      throw new Error('条目配图路径无效');
    }
  }
  for (const scale of [entry.imageScale, entry.imageScaleDark]) {
    if (scale !== undefined && (!Number.isInteger(scale) || scale < 10 || scale > 200)) {
      throw new Error('图片缩放必须为 10–200% 的整数');
    }
  }
  for (const opacity of [entry.imageOpacity, entry.imageOpacityDark]) {
    if (opacity !== undefined) validateMediaOpacity(opacity);
  }
}

export function entryImageSources(home, research = []) {
  const entries = [...(home?.experience ?? []), ...research.map(record => record.document.frontmatter)];
  return entries.flatMap(entry => [entry.image, entry.imageDark]).filter(Boolean);
}

function validLink(href) {
  if (!href) return true;
  if (/[\s\\\x00-\x1f]/.test(href)) return false;
  if (/^\/(?:[a-z0-9-]+\/)*(?:#[a-z][a-z0-9_-]*)?$/i.test(href)) return true;
  if (!/^https:\/\/[^/?#]/i.test(href)) return false;
  try {
    const url = new URL(href);
    return url.protocol === 'https:' && !url.username && !url.password && Boolean(url.hostname);
  } catch { return false; }
}

export function validateHome(home) {
  if (home === undefined) return defaultHome;
  if (home?.titles !== undefined) {
    if (!hasKeys(home.titles, [], Object.keys(defaultTitles)) ||
        Object.values(home.titles).some(pair => !hasKeys(pair,['en','zh']) ||
          ![pair.en,pair.zh].every(s => typeof s === 'string' && s.length <= 120))) {
      throw new Error('栏目标题应为不超过 120 个字符的中英文文本');
    }
  }
  if (!hasKeys(home, panels, ['titles'])) throw new Error('首页栏目配置无效');
  for (const panel of panels) {
    const fields = Object.keys(homeFields[panel]);
    const keys = Object.keys(newHomeEntry(panel));
    const optional = panel === 'experience' ? entryImageFields : [];
    const invalid = () => { throw new Error(homeLabels[panel] + '的内容格式无效'); };
    if (!Array.isArray(home[panel])) invalid();
    for (const row of home[panel]) {
      if (!hasKeys(row, keys, optional) || typeof row.hidden !== 'boolean') invalid();
      for (const field of fields) {
        const value = row[field];
        if (!hasKeys(value,['en','zh']) || !text(value.en) || !text(value.zh)) invalid();
      }
      if (panel === 'experience') {
        if (!icons.has(row.icon)) invalid();
        validateEntryImages(row);
      }
      if (panel === 'education' && typeof row.useProfile !== 'boolean') invalid();
      if (panel === 'news' && (!text(row.href) || !validLink(row.href))) {
        throw new Error('动态链接请填写 HTTPS 网址或站内路径，例如 /research/');
      }
    }
  }
  return home;
}

function localText(value, chinese) {
  return (chinese ? value.zh.trim() : value.en.trim()) || value.en.trim() || value.zh.trim();
}

export function homeError(home) {
  if (!home) return null;
  for (const panel of panels) {
    for (const [index, row] of home[panel].entries()) {
      if (row.hidden) continue;
      const label = homeLabels[panel] + '第 ' + (index + 1) + ' 条';
      const [field] = Object.keys(homeFields[panel]);
      if (!row.useProfile && !localText(row[field], false)) return label + '请填写' + homeFields[panel][field];
      if (panel === 'skills' && !localText(row.description, false)) return label + '请填写技能与工具';
    }
  }
  return null;
}

export function homeContent(home = defaultHome, profile, chinese = false, local = '/') {
  function entries(panel) {
    return home[panel].filter(row => !row.hidden).map(row => {
      const result = { ...row };
      for (const field of Object.keys(homeFields[panel])) result[field] = localText(row[field], chinese);
      return result;
    });
  }
  const news = entries('news').map(row => {
    // A link stays usable when the writer rephrases a sentence or uses a single language.
    const href = validLink(row.href) && row.href
      ? row.href.startsWith('/') ? local + row.href.slice(1) : row.href
      : '';
    const start = row.linkText ? row.text.indexOf(row.linkText) : -1;
    if (!href || start < 0) return { ...row, href, before: href ? '' : row.text, anchor: href ? row.text : '', after: '' };
    return { ...row, href, before: row.text.slice(0, start), anchor: row.linkText, after: row.text.slice(start + row.linkText.length) };
  });
  const education = entries('education').map(row => row.useProfile
    ? { ...row, institution: profile.institution, degree: profile.degree }
    : row).filter(row => row.institution || row.degree);
  return { news, experience: entries('experience'), education, awards: entries('awards'), skills: entries('skills') };
}
