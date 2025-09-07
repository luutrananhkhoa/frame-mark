export interface Bookmark {
  id: string;
  xPct: number;
  yPct: number;
  label: string;
  description?: string;
  color?: string;
  icon?: string;
  group?: string;
  locked?: boolean;
  createdAt: string;
  updatedAt: string;
}
