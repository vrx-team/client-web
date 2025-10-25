<template>
  <aside class="sidebar">
    <div class="sidebar-header">
      <h1 class="logo">VRX</h1>
    </div>
    <nav class="sidebar-nav">
      <router-link to="/" class="nav-item" active-class="active">
        <span class="icon">🏠</span>
        <span class="label">{{ t('nav.home') }}</span>
      </router-link>
      <router-link to="/feed" class="nav-item" active-class="active">
        <span class="icon">📋</span>
        <span class="label">{{ t('nav.feed') }}</span>
      </router-link>
      <router-link to="/friends" class="nav-item" active-class="active">
        <span class="icon">👥</span>
        <span class="label">{{ t('nav.friends') }}</span>
      </router-link>
      <router-link to="/worlds" class="nav-item" active-class="active">
        <span class="icon">🌍</span>
        <span class="label">{{ t('nav.worlds') }}</span>
      </router-link>
      <router-link to="/avatars" class="nav-item" active-class="active">
        <span class="icon">🎭</span>
        <span class="label">{{ t('nav.avatars') }}</span>
      </router-link>
      <router-link to="/plugins" class="nav-item" active-class="active">
        <span class="icon">🧩</span>
        <span class="label">{{ t('nav.plugins') }}</span>
      </router-link>
      <router-link to="/accounts" class="nav-item" active-class="active">
        <span class="icon">👥</span>
        <span class="label">{{ t('nav.accounts') }}</span>
      </router-link>
      <router-link to="/settings" class="nav-item" active-class="active">
        <span class="icon">⚙️</span>
        <span class="label">{{ t('nav.settings') }}</span>
      </router-link>
    </nav>
    <div class="sidebar-footer">
      <div class="connection-status" :class="{ connected: socketStore.connected }">
        <span class="status-dot"></span>
        <span class="status-text">{{ socketStore.connected ? t('status.connected') : t('status.disconnected') }}</span>
      </div>
      <button @click="handleLogout" class="logout-btn">
        <span class="icon">🚪</span>
        <span class="label">{{ t('nav.logout') }}</span>
      </button>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useSocketStore } from '@/stores/socket';

const { t } = useI18n();
const router = useRouter();
const authStore = useAuthStore();
const socketStore = useSocketStore();

function handleLogout() {
  authStore.logout();
  socketStore.disconnect();
  router.push('/login');
}
</script>

<style lang="scss" scoped>
.sidebar {
  width: 240px;
  background: #1a1a1a;
  border-right: 1px solid #2a2a2a;
  display: flex;
  flex-direction: column;
}

.sidebar-header {
  padding: 1.5rem;
  border-bottom: 1px solid #2a2a2a;

  .logo {
    font-size: 1.5rem;
    font-weight: 700;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}

.sidebar-nav {
  flex: 1;
  padding: 1rem 0;
  overflow-y: auto;
}

.nav-item {
  display: flex;
  align-items: center;
  padding: 0.75rem 1.5rem;
  color: #aaa;
  text-decoration: none;
  transition: all 0.2s;

  &:hover {
    background: #2a2a2a;
    color: #fff;
  }

  &.active {
    background: linear-gradient(90deg, rgba(102, 126, 234, 0.1) 0%, transparent 100%);
    color: #667eea;
    border-left: 3px solid #667eea;
  }

  .icon {
    margin-right: 0.75rem;
    font-size: 1.25rem;
  }

  .label {
    font-size: 0.9rem;
  }
}

.sidebar-footer {
  padding: 1rem;
  border-top: 1px solid #2a2a2a;
}

.connection-status {
  display: flex;
  align-items: center;
  padding: 0.5rem;
  margin-bottom: 0.5rem;
  font-size: 0.85rem;
  color: #888;

  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #888;
    margin-right: 0.5rem;
  }

  &.connected {
    color: #4ade80;

    .status-dot {
      background: #4ade80;
      box-shadow: 0 0 8px rgba(74, 222, 128, 0.6);
    }
  }
}

.logout-btn {
  width: 100%;
  display: flex;
  align-items: center;
  padding: 0.75rem;
  background: #2a2a2a;
  border: none;
  border-radius: 0.5rem;
  color: #aaa;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #3a3a3a;
    color: #fff;
  }

  .icon {
    margin-right: 0.75rem;
  }
}
</style>
