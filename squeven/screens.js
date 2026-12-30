// Taps mark the button that leads to the next screen, pins are placed beside the text they explain; both are percent of the screen. Areas are set by hand in px of a 390 × 844 screen: what stays sharp for each pin.
export const SIZE = [780, 1688];
export const AREA_SIZE = [390, 844];
export const SCREENS = {
  "group": { tap: [50, 92.9], pins: [[99, 24.0], [51, 43.6], [99, 67.0], [99, 92.9]], areas: [[16, 163, 358, 163], [16, 334, 176, 68], [16, 422, 358, 302], [24, 748, 342, 72]] },
  "add": { tap: [65.6, 92.9], pins: [[31, 48.1], [99, 61.4], [99, 76.0]], areas: [[16, 276, 310, 150], [24, 494, 342, 48], [16, 550, 358, 182]] },
  "balances": { tap: [50, 28.8], pins: [[99, 32.2], [99, 59.2]], areas: [[16, 188, 358, 196], [16, 500, 358, 58]] },
  "trips": { pins: [[95.4, 24.9], [95.4, 61]], areas: [[16, 159, 358, 264], [16, 431, 358, 172]] },
  "voice": { pins: [[94, 16.0], [91, 54.0]], areas: [[16, 112, 350, 92], [16, 404, 312, 146]] },
  "voice-heard": { pins: [[99, 49.5], [99, 74.4]], areas: [[16, 392, 358, 74], [16, 523, 358, 209]] },
  "split": { pins: [[63, 58.3], [99, 66.7]], areas: [[16, 476, 204, 34], [16, 518, 358, 214]] },
  "split-exact": { pins: [[99, 58.5], [43.5, 84.7]], areas: [[16, 378, 358, 292], [16, 690, 358, 48]] },
  "pair-offer": { pins: [[97, 46.6], [99, 87.7]], areas: [[24, 380, 342, 172], [16, 660, 358, 164]] },
  "balance-trace": { pins: [[99, 38.3], [99, 71]], areas: [[16, 274, 358, 98], [16, 400, 358, 384]] },
  "transfer": { tap: [50, 92.9], pins: [[95, 42.8], [99, 76.0]], areas: [[16, 318, 302, 124], [16, 550, 358, 182]] },
  "settled": { pins: [[84, 34.5]], areas: [[48, 186, 294, 432]] },
  "edge-offline": { pins: [[99, 22], [99, 63.4]], areas: [[16, 160, 358, 54], [16, 508, 358, 54]] },
  "edge-rate": { pins: [[92, 48.1]], areas: [[16, 388, 328, 36]] },
};
export const DEMO = ["group", "add", "balances", "transfer", "settled"];
// The path on a wide window: a list on the left, the opened thing on the right.
export const WIDE_SIZE = [2200, 1230];
export const PANEL_SIZE = [914, 1456];
export const WIDE = [{ name: "wide-group", tap: [77.4, 14.2] }, { name: "wide-group", panel: true, tap: [83.9, 90] }, { name: "wide-balance" }];
// Short plays on a phone of a scene. The screen named as the play is the shot itself; `hold` is ms before the finger comes to `tap`, the place in percent.
// A play never opens a screen that stands beside it: the finger presses, and the next phone shows what opens.
export const PLAYS = {
  "trips": [{ screen: "trips", hold: 2600, tap: [50, 34] }],
  "voice": [{ screen: "voice-form", hold: 1000, tap: [6.4, 92.9] }, { screen: "voice", hold: 3800, tap: [70.8, 92.9] }],
  "balances": [{ screen: "balances", hold: 2600, tap: [40, 63] }],
  "transfer": [{ screen: "transfer", hold: 2600, tap: [50, 92.9] }],
};
