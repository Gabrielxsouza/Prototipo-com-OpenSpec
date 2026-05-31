export type ResistorColor =
  | 'black'
  | 'brown'
  | 'red'
  | 'orange'
  | 'yellow'
  | 'green'
  | 'blue'
  | 'violet'
  | 'gray'
  | 'white'
  | 'gold'
  | 'silver';

export interface ColorInfo {
  color: ResistorColor;
  value?: number;
  multiplier?: number;
  tolerance?: number;
  hex: string;
}

export const COLOR_MAP: Record<ResistorColor, ColorInfo> = {
  black: { color: 'black', value: 0, multiplier: 1, hex: '#000000' },
  brown: { color: 'brown', value: 1, multiplier: 10, tolerance: 1, hex: '#8B4513' },
  red: { color: 'red', value: 2, multiplier: 100, tolerance: 2, hex: '#FF0000' },
  orange: { color: 'orange', value: 3, multiplier: 1000, hex: '#FFA500' },
  yellow: { color: 'yellow', value: 4, multiplier: 10000, hex: '#FFFF00' },
  green: { color: 'green', value: 5, multiplier: 100000, tolerance: 0.5, hex: '#008000' },
  blue: { color: 'blue', value: 6, multiplier: 1000000, tolerance: 0.25, hex: '#0000FF' },
  violet: { color: 'violet', value: 7, multiplier: 10000000, tolerance: 0.1, hex: '#EE82EE' },
  gray: { color: 'gray', value: 8, multiplier: 100000000, tolerance: 0.05, hex: '#808080' },
  white: { color: 'white', value: 9, multiplier: 1000000000, hex: '#FFFFFF' },
  gold: { color: 'gold', multiplier: 0.1, tolerance: 5, hex: '#FFD700' },
  silver: { color: 'silver', multiplier: 0.01, tolerance: 10, hex: '#C0C0C0' },
};

export const DIGIT_COLORS: ResistorColor[] = [
  'black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'gray', 'white'
];

export const MULTIPLIER_COLORS: ResistorColor[] = [
  'black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'gray', 'white', 'gold', 'silver'
];

export const TOLERANCE_COLORS: ResistorColor[] = [
  'brown', 'red', 'green', 'blue', 'violet', 'gray', 'gold', 'silver'
];

export const calculateResistance = (
  band1: ResistorColor,
  band2: ResistorColor,
  multiplier: ResistorColor
): number => {
  const digit1 = COLOR_MAP[band1].value ?? 0;
  const digit2 = COLOR_MAP[band2].value ?? 0;
  const mult = COLOR_MAP[multiplier].multiplier ?? 1;

  return (digit1 * 10 + digit2) * mult;
};

export const getTolerance = (band4: ResistorColor): number => {
  return COLOR_MAP[band4].tolerance ?? 20; // Default 20% if not found (though 4-band usually has 4th)
};

export const formatResistance = (ohms: number): string => {
  if (ohms >= 1000000) {
    const value = ohms / 1000000;
    return `${Number.isInteger(value) ? value : value.toFixed(1)}M Ohm${value !== 1 ? 's' : ''}`;
  }
  if (ohms >= 1000) {
    const value = ohms / 1000;
    return `${Number.isInteger(value) ? value : value.toFixed(1)}k Ohm${value !== 1 ? 's' : ''}`;
  }
  return `${ohms} Ohm${ohms !== 1 ? 's' : ''}`;
};
