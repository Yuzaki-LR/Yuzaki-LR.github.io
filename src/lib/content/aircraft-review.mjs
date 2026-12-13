export const reviewSlug = 'more-electric-aircraft';
export const reviewPath = 'research/' + reviewSlug;
export const reviewRoute = '/' + reviewPath + '/';
export const reviewDoi = '10.3390/aerospace13111003';

// Section IDs survive translation and reordering. A hidden or removed section
// must never leave its illustration attached to a different argument.
export function reviewFigure(sectionId, chinese = false) {
  if (sectionId === 'mea-supply') return {
    file: 'assets/mea-figure-2.png', width: 3251, height: 1598,
    source: chinese ? '原文图 2' : 'Figure 2',
    alt: chinese ? '起动发电机经功率变换器接入电力母线，母线连接机载电池、作动器、防冰设备和压气机。'
      : 'A starter-generator feeds a bus through a power converter. The bus connects to the battery, actuators, anti-icing equipment and compressor.',
    caption: chinese
      ? '多电飞机的二次能源架构。灰色表示电能，黄色表示压气机向空调和客舱增压系统输送的气压能。'
      : 'Secondary energy architecture of a more-electric aircraft. Grey denotes electrical power. Yellow shows compressed air supplied to the air conditioning and cabin pressurisation systems.',
  };
  if (sectionId === 'mea-installation') return {
    file: 'assets/mea-figure-10.png', width: 4342, height: 2412,
    source: chinese ? '原文图 10' : 'Figure 10',
    alt: chinese ? '波音 787、空客 A380 和 A350 的电池位置，以及 A380 和 A350 的飞控作动与动力分配。'
      : 'Battery locations on the Boeing 787, Airbus A380 and A350, with flight-control actuation and power allocation on the two Airbus aircraft.',
    caption: chinese
      ? '（a）、（b）、（e）分别标出 787、A380 和 A350 的电池位置。（d）标示主要操纵面。（c）和（f）分别展示 A380 和 A350 的飞控作动与动力分配。'
      : 'Panels (a), (b) and (e) show battery locations on the 787, A380 and A350, respectively. Panel (d) identifies the control surfaces. Panels (c) and (f) show how those surfaces are actuated and powered on the A380 and A350.',
  };
}
