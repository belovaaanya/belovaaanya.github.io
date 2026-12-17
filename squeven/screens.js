// The only file to touch when the app gets a new look: swap the images, then move the pins and taps (percent of the screen).
export const SCREENS = {
  group: { w: 780, h: 1688, tap: [88.5, 93.6], pins: [[93, 18], [95, 40], [96, 89.5]] },
  add: { w: 780, h: 1688, tap: [50, 81.4], pins: [[92, 9], [46, 31], [93, 78]] },
  "pair-offer": { w: 716, h: 354, pins: [[95, 10], [95, 76]] },
  balances: { w: 780, h: 1688, tap: [78, 65.4], pins: [[46, 20], [50, 58], [94, 72]] },
  settled: { w: 780, h: 1688, pins: [[94, 15], [93, 51], [93, 73]] },
  "even-group": { w: 764, h: 344, pins: [[95, 88]] },
  "edge-offline": { w: 780, h: 1688, pins: [[93, 15], [44, 48]] },
  "edge-rate": { w: 780, h: 1688, pins: [[93, 41], [93, 51]] },
  "edge-pending": { w: 780, h: 1688, pins: [[93, 14], [44, 55]] },
  "edge-split": { w: 780, h: 1688, pins: [[94, 15], [93, 22]] },
};
export const DEMO = ["group", "add", "balances", "settled"];
