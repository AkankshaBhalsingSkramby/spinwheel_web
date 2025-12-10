export interface User {
  email: string;
  username: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
}

export enum ButtonVariant {
  PRIMARY = 'PRIMARY',
  SECONDARY = 'SECONDARY',
  GHOST = 'GHOST'
}

export interface WheelSegment {
  id: number;
  label: string;
  value: string;
  color: string; // 'neon-pink' | 'neon-cyan' | 'neon-green' | 'neon-yellow' | 'white' | 'zinc-400'
  type: 'money' | 'multiplier' | 'action';
}