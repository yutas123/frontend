'use client';

import { v4 as uuidv4 } from 'uuid';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthResult, AuthState, User } from '@/modules/auth/types/auth';

const mockUser: User = {
  // id: uuidv4(),
  id: '5eb42818-5a63-4821-938f-cd75c05bcf0d',
  username: 'mock_user',
  // tenantId: uuidv4(),
  tenantId: 'd27ad44e-5f93-48e3-a5ba-ffaa1b035ae6',
  email: 'mock@example.com',
  name: 'Mock User',
  avatar: 'https://mui.com/static/images/avatar/1.jpg',
  actorType: 'user',
  actorOid: uuidv4(),
};

const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: true,

      initialize: () => {
        set({ isLoading: true });
        // TODO: 本実装の際に仮ログインするロジックを削除する
        setTimeout(() => {
          const currentUser = get().user;
          set({
            isAuthenticated: !!currentUser,
            isLoading: false,
          });
        }, 1000);
      },

      login: async () => {
        set({ isLoading: true });

        return new Promise<void>((resolve) => {
          setTimeout(() => {
            // URLから tenant_id を取得
            const urlParams = new URLSearchParams(window.location.search);
            const tenantId = urlParams.get('tenant_id');
            console.log('login tenantId', tenantId);
            if (!tenantId) {
              set({ isLoading: false });
              setTimeout(() => {
                throw new Error('tenant_id が指定されていません。URLに ?tenant_id=xxxx を追加してください。');
              }, 1000);
              return;
            }

            // tenant_id がある場合はそれを使用、ない場合はデフォルト値を使用
            const userWithTenantId = tenantId ? { ...mockUser, tenantId } : mockUser;

            set({
              user: userWithTenantId,
              isAuthenticated: true,
              isLoading: false,
            });
            resolve();
          }, 2000);
        });
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
      },

      signIn: async ({ username, password }) => {
        set({ isLoading: true });

        return new Promise<AuthResult>((resolve) => {
          setTimeout(() => {
            if (username === 'admin' && password === 'password') {
              const user = { ...mockUser, username };
              set({
                user,
                isAuthenticated: true,
                isLoading: false,
              });
              resolve({
                isSuccess: true,
                message: 'ログインに成功しました',
                user,
              });
            } else {
              set({ isLoading: false });
              resolve({
                isSuccess: false,
                message: 'ユーザー名またはパスワードが正しくありません',
              });
            }
          }, 1500);
        });
      },

      setUser: (user) => {
        set({
          user,
          isAuthenticated: !!user,
        });
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export default useAuthStore;
