import { projectTranslations } from './zh-projects.mjs';
import { tigerTranslations } from './zh-tiger.mjs';
import { parseImageBlock } from './image-block.mjs';

// Exact matches keep a later edit from silently displaying an older translation.
const translations = new Map(Object.entries({
  ...projectTranslations,
  ...tigerTranslations,
  "My contribution": "我的工作",
  "**Lead researcher and first author** · University of Birmingham · Nov 2024 – Jan 2026": "**研究负责人、第一作者** · 伯明翰大学 · 2024 年 11 月至 2026 年 1 月",
  "I led the literature review and prepared the figures and manuscript. I synthesised more than 150 sources on onboard generation, SiC and GaN power conversion, energy recovery, cooling, storage and fault protection.": "我主导了文献综述，负责图表绘制和论文撰写。我梳理了 150 余篇文献，涵盖机载发电、碳化硅（SiC）与氮化镓（GaN）功率变换、能量回收、热管理、储能和故障保护。",
  "I grouped studies by the task the equipment had to perform and compared their operating conditions. I distinguished calculations and simulations from bench tests and in-service evidence, then assessed what the results meant for installed mass, mission energy use and power available after a fault.": "我按设备承担的供电任务归类文献，比较各项研究的运行条件，区分理论计算、数值仿真、台架试验和在役应用证据，进而分析部件改进对装机总质量、任务能耗和故障后供电能力的影响。",
  "I compared the Boeing 787, Airbus A350 and A380. The 787 uses electrical power for cabin air compression and wing anti-icing. The A350 and A380 retain engine bleed air and combine two hydraulic systems with two electrical systems for flight control.": "我对比了波音 787、空客 A350 和 A380 的电气化方案。787 采用电动压气机为客舱供气，并以电能为机翼防冰。A350 和 A380 保留发动机引气，飞控作动则结合两套液压系统和两套电气系统。",
  "How onboard equipment draws power": "机载设备如何获得动力",
  "In a more-electric aircraft, the electrical bus supplies loads that still need other forms of energy. For example, an electric compressor supplies air for cabin pressurisation, while an electrohydraulic actuator converts electrical power into hydraulic power locally.": "在多电飞机上，电力母线向机载设备供电，设备再按需将电能转化为其他形式的能量。例如，电动压气机为客舱增压提供压缩空气，电液作动器则在本地将电能转化为液压能。",
  "Battery locations and flight controls": "电池布局与飞行控制",
  "The Boeing 787 carries its main battery in the forward electronics bay and its auxiliary power unit battery in the aft bay. The A380 and A350 differ in how they distribute electrically powered actuators across their ailerons, elevators, spoilers and rudders.": "波音 787 的主电池位于前电子设备舱，辅助动力装置电池位于后电子设备舱。A380 和 A350 的差别则在于电动作动器在副翼、升降舵、扰流板和方向舵上的分布。",
  "One machine, two directions of power flow": "同一台电机，两种功率流向",
  "During engine start, the electrical supply must deliver enough power to accelerate the shaft. Once the engine is running, the shaft drives the same machine to supply the aircraft. I compared the short burst of power needed for starting with the voltage regulation and cooling needed for continuous generation.": "起动发动机时，电源要为电机提供足够的功率，使发动机轴加速。发动机正常运转后，轴又驱动同一台电机向飞机供电。我对比了起动阶段对短时功率的要求，以及持续发电时对稳压和散热的要求。",
  "Where does the heat go?": "热量最终去了哪里？",
  "A cooler component can still cost the aircraft energy. I traced the heat from electrical machines, power electronics and backup batteries to the available heat sinks, accounting for the mass of cooling equipment and the power drawn by pumps, fans and refrigeration.": "降低部件温度也可能增加飞机的能耗。我梳理了电机、功率电子设备和备用电池产生的热量如何传递到可用热沉，并分析了冷却设备的安装质量，以及泵、风扇和制冷设备的耗电量。",
  "Phase-change material can absorb a short peak in heat production. It must release that heat later. Whether the system can sustain a given output therefore depends on the cooling conditions over the flight, including changes in airflow and the amount of fuel available to absorb heat.": "相变材料能在短时热负荷高峰暂存热量，但随后仍需释放。系统能否维持给定的输出功率，取决于飞行各阶段的散热条件，包括气流变化和可用于吸热的剩余燃油量。",
  "What carries over from electric propulsion?": "哪些电推进技术可以迁移？",
  "I examined which methods developed for electric propulsion could also serve non-propulsive loads. For example, both systems can use variable-speed generators feeding a common DC bus. The voltage regulation method may transfer, but its mass and efficiency must be reassessed over the actual engine speed range and load profile.": "我分析了电推进系统的哪些方法也适用于非推进负载。例如，两类系统都可能由多台变速发电机向共用直流母线供电。稳压方法可以借鉴，但仍须根据实际发动机转速范围和负载变化重新评估系统质量与效率。",
  "I identified priorities for further work in electrothermal design, power management after faults, battery health prediction and airworthiness compliance.": "我将电热协同设计、故障后的功率管理、电池健康状态预测及适航符合性验证归纳为值得进一步研究的方向。",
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
