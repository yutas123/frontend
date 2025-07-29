import type { ActorType } from '@/shared/libs/api/types/api';

export interface User {
  id: string;
  username: string;
  tenantId: string;
  email: string;
  name: string;
  avatar?: string;
  actorType: ActorType;
  actorOid: string;
}

export interface AuthResult {
  isSuccess: boolean;
  message?: string;
  user?: User;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  initialize: () => void;
  login: () => Promise<void>;
  logout: () => void;
  signIn: (params: { username: string; password: string }) => Promise<AuthResult>;
  setUser: (user: User | null) => void;
}
