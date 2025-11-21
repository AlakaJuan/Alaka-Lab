export type SpeedLevel = 1 | 2 | 3 | 4 | 5;

export interface Star {
  x: number;
  y: number;
  z: number;
  pz: number; // Previous Z for streak effect (optional)
  color: string;
  size: number;
}