// Taps mark the button that leads to the next screen, pins are placed beside the text they explain; both are percent of the screen. Areas are set by hand in px of a 390 × 844 screen: what stays sharp for each pin.
export const SIZE = [780, 1688];
export const AREA_SIZE = [390, 844];
export const SCREENS = {
  "group": { tap: [50, 94.1], pins: [[99, 24], [51, 40.5], [99, 65], [99, 94]], areas: [[16, 163, 358, 136], [16, 308, 176, 68], [16, 395, 358, 310], [24, 764, 342, 60]] },
  "add": { tap: [65.6, 94.5], pins: [[76, 40], [99, 63.7], [99, 78.3]], areas: [[16, 296, 250, 128], [24, 514, 342, 48], [16, 570, 358, 182]] },
  "balances": { tap: [50, 28.8], pins: [[99, 32.2], [99, 59.2]], areas: [[16, 188, 358, 196], [16, 500, 358, 58]] },
  "trips": { pins: [[95.4, 24.9], [95.4, 61]], areas: [[16, 159, 358, 264], [16, 431, 358, 168]] },
  "voice": { pins: [[94, 16], [91, 55.2]], areas: [[16, 112, 350, 92], [16, 414, 312, 146]] },
  "voice-heard": { pins: [[99, 51.5], [99, 76.7]], areas: [[16, 412, 358, 76], [16, 543, 358, 209]] },
  "split": { pins: [[63, 60.6], [99, 69]], areas: [[16, 496, 204, 34], [16, 538, 358, 214]] },
  "split-exact": { pins: [[99, 71.5], [43.5, 87]], areas: [[16, 514, 358, 180], [16, 710, 358, 48]] },
  "pair-offer": { pins: [[97, 49], [99, 90.5]], areas: [[24, 394, 342, 188], [16, 708, 358, 120]] },
  "balance-trace": { pins: [[99, 36.5], [99, 68]], areas: [[16, 264, 358, 88], [16, 388, 358, 440]] },
  "transfer": { tap: [50, 94.5], pins: [[86, 44], [99, 78.3]], areas: [[16, 328, 302, 124], [16, 570, 358, 182]] },
  "settled": { pins: [[84, 36]], areas: [[48, 205, 294, 412]] },
  "edge-offline": { pins: [[99, 20], [99, 63.2]], areas: [[16, 164, 358, 42], [16, 496, 358, 50]] },
  "edge-rate": { pins: [[84, 48.5]], areas: [[16, 394, 304, 32]] },
};
export const DEMO = ["group", "add", "balances", "transfer", "settled"];
// Short plays on a phone of a scene. The screen named as the play is the shot itself; `hold` is ms before the finger comes to `tap`, the place in percent.
export const PLAYS = {
  "trips": [{ screen: "trips", hold: 2000, tap: [50, 34] }, { screen: "group", hold: 2600 }],
  "voice": [{ screen: "voice-form", hold: 1000, tap: [6.4, 94.5] }, { screen: "voice", hold: 3800, tap: [70.8, 94.5] }, { screen: "voice-heard", hold: 2800 }],
  "balances": [{ screen: "balances", hold: 2000, tap: [40, 63] }, { screen: "balance-trace", hold: 2800 }],
  "transfer": [{ screen: "transfer", hold: 2000, tap: [50, 94.5] }, { screen: "settled", hold: 2400 }],
};
