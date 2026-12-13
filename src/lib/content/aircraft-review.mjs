export const reviewSlug = 'more-electric-aircraft';
export const reviewPath = 'research/' + reviewSlug;
export const reviewRoute = '/' + reviewPath + '/';
export const reviewDoi = '10.3390/aerospace13111003';

// Section IDs survive translation and reordering. A hidden or removed section
// must never leave its illustration attached to a different argument.
export function reviewFigure(sectionId, chinese = false) {
  if (sectionId === 'mea-starting') return {
    file: 'assets/mea-figure-3.png', width:3895, height:3612,
    source: chinese ? '原文图 3 · 第 3.1 节 · 第 7 页' : 'Figure 3 · Section 3.1 · p. 7',
    alt: chinese ? '气动起动与独立发电机，以及起动发电一体机在两种模式下的功率流向。'
      : 'Power paths for a pneumatic starter and separate generator, and for an integrated starter-generator.',
    caption: chinese
      ? '（a）空气涡轮起动机和发电机分开工作。（b）起动时，电机驱动发动机轴。（c）发电时，发动机轴驱动电机向母线供电。红色虚线表示绕线励磁配置的励磁供电路径。'
      : '(a) A pneumatic starter and a separate generator. In the integrated machine, power flows to the engine shaft during starting (b) and from the shaft to the electrical bus during generation (c). Red dashed arrows show the excitation supply for the wound-field configuration.',
  };
  if (sectionId === 'mea-cooling') return {
    file:'assets/mea-figure-7.png', width:3840, height:2440,
    source: chinese ? '原文图 7 · 第 3.4 节 · 第 29 页' : 'Figure 7 · Section 3.4 · p. 29',
    alt: chinese ? '从电机、功率电子设备及备用电池，经局部吸热和热输运，到空气、蒙皮及燃油热沉的示意图。'
      : 'Heat paths from electrical machines, power electronics and backup batteries to air, aircraft skin and fuel.',
    caption: chinese
      ? '从左到右依次为热源、局部吸热、热输运和最终散热。下方双向箭头表示相变材料暂存和释放热量；可选的制冷环节需要额外电能。'
      : 'From left to right: heat sources, local heat acquisition, transport and heat rejection. The two-way arrow marks temporary storage and release by the phase-change material. Optional refrigeration requires electrical input.',
  };
}
