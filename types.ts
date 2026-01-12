
export interface UserStatus {
  lastCheckIn: string; // ISO string
  streakCount: number;
  totalCheckIns: number;
  isInactiveWarning: boolean;
}

export interface Post {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  likes: number;
  image?: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  isNotified: boolean;
}

export type ViewType = 'dashboard' | 'feed' | 'safety' | 'profile';
