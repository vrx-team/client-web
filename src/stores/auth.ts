import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useAuthStore = defineStore('auth', () => {
  const isAuthenticated = ref(false);
  const user = ref<any>(null);
  const token = ref<string | null>(null);

  function login(authToken: string, userData: any) {
    token.value = authToken;
    user.value = userData;
    isAuthenticated.value = true;
    localStorage.setItem('vrx_token', authToken);
    localStorage.setItem('vrx_user', JSON.stringify(userData));
  }

  function logout() {
    token.value = null;
    user.value = null;
    isAuthenticated.value = false;
    localStorage.removeItem('vrx_token');
    localStorage.removeItem('vrx_user');
  }

  function initialize() {
    const savedToken = localStorage.getItem('vrx_token');
    const savedUser = localStorage.getItem('vrx_user');

    if (savedToken && savedUser) {
      token.value = savedToken;
      user.value = JSON.parse(savedUser);
      isAuthenticated.value = true;
    }
  }

  return {
    isAuthenticated,
    user,
    token,
    login,
    logout,
    initialize,
  };
});
