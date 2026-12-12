import { projectTranslations } from './zh-projects.mjs';
import { tigerTranslations } from './zh-tiger.mjs';
import { parseImageBlock } from './image-block.mjs';

// Exact matches keep a later edit from silently displaying an older translation.
const translations = new Map(Object.entries({
  ...projectTranslations,
  ...tigerTranslations,
  "I am a BEng student in Electronic and Electrical Engineering at the University of Birmingham. Since June 2026, I have been an undergraduate researcher supervised by Dr Le Zhang.": "我在伯明翰大学攻读电子与电气工程学士学位。自 2026 年 6 月起，我在 Le Zhang 博士的指导下从事本科科研工作。",
  "My research focuses on text-guided 3D medical image localisation and segmentation. I designed and trained a network that aligns chest CT features with natural-language lesion descriptions.": "我的研究方向是文本引导的三维医学影像定位与分割。我设计并训练了一个网络，将胸部 CT 特征与自然语言描述的病灶信息对齐。",
  "BEng Electronic and Electrical Engineering": "电子与电气工程学士在读",
  "University of Birmingham": "伯明翰大学",
  "Embodied AI": "具身智能",
  "Computer Vision": "计算机视觉",
  "Medical Imaging": "医学影像",
  "Robotics": "机器人技术",
  "Machine Learning": "机器学习",
  "First-author review article": "第一作者 · 综述论文",
  "First-author manuscript": "第一作者 · 研究论文",
  "Published": "已发表",
  "Submitted manuscript — Under editorial review": "编辑审阅中",
  "Under review": "审稿中",
  "30 October 2026": "2026 年 10 月 30 日",
  "Key Technologies and System Integration for More-Electric Aircraft Power Systems: Research Progress, Challenges and Future Directions": "多电飞机电力系统的关键技术与系统集成：研究进展、挑战与未来方向",
  "We reviewed onboard power generation, SiC/GaN power conversion, energy recovery, thermal management, energy storage and fault protection in more-electric aircraft.": "我们综述了多电飞机的机载发电、SiC/GaN 功率变换、能量回收、热管理、储能及故障保护技术。",
  "Text-Guided Precise 3D Localization Model for Multiple Lesion Types in Chest CT": "文本引导的胸部 CT 多类型病灶三维精准定位模型",
  "I developed TIGER to locate multiple 3D regions in chest CT from a free-text finding. The predicted boxes can guide a segmentation model or filter its existing predictions.": "我开发了 TIGER，根据自由文本影像描述在胸部 CT 中定位多个三维感兴趣区域。预测框既可引导分割模型推理，也可用于筛选已有的分割结果。",
  "Power generation, conversion and distribution across different flight phases": "不同飞行阶段的发电、功率变换与配电需求",
  "Thermal management, onboard energy storage and power supply after a fault": "热管理、机载储能和故障后的供电恢复",
  "Where more-electric aircraft and electrified propulsion share technology and where their requirements differ": "多电飞机与电气化推进系统的共用技术及各自的应用边界"
}));

export function zh(value) {
  return typeof value === 'string' ? translations.get(value.trim()) ?? value : value;
}

function translateBlock(block) {
  if (!block.markdown) return block;
  if (block.type !== 'image') return { ...block, markdown: zh(block.markdown) };
  const image = parseImageBlock(block.markdown);
  if (!image) return block;
  const caption = zh(image.caption);
  const alt = image.alt === 'Image' && caption ? caption : zh(image.alt);
  return { ...block, markdown: `![${alt}](${image.source})${caption ? '\n' + caption : ''}` };
}

export function translateProject(document) {
  const data = document.frontmatter;
  return {
    ...document,
    frontmatter: {
      ...data,
      title: zh(data.title), shortTitle: zh(data.shortTitle),
      category: zh(data.category), role: zh(data.role),
      summary: zh(data.summary), methods: data.methods.map(zh),
    },
    sections: document.sections.map(section => ({
      ...section, title: zh(section.title), blocks: section.blocks.map(translateBlock),
    })),
  };
}
