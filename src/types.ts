export type Segment = {
  id: string;
  label: string;
  weight: number;
  color: string;
};

export type Wheel = {
  id: string;
  title: string;
  segments: Segment[];
  isSpinning: boolean;
  winner: Segment | null;
};
