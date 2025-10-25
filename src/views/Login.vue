<template>
  <div class="login-container">
    <div class="login-box">
      <h1 class="logo">VRX</h1>
      <p class="tagline">{{ t('login.tagline') }}</p>

      <!-- VRChat Login Form -->
      <div v-if="showVRChatForm" class="vrchat-form">
        <button @click="showVRChatForm = false" class="back-btn">← Back</button>
        <h2>VRChat Login</h2>
        <div class="form-group">
          <label for="username">Username or Email</label>
          <input
            id="username"
            v-model="vrchatUsername"
            type="text"
            placeholder="Your VRChat username"
            @keyup.enter="submitVRChatLogin"
          />
        </div>
        <div class="form-group">
          <label for="password">Password</label>
          <input
            id="password"
            v-model="vrchatPassword"
            type="password"
            placeholder="Your VRChat password"
            @keyup.enter="submitVRChatLogin"
          />
        </div>
        <div class="form-group">
          <label for="totp">2FA Code (Optional)</label>
          <input
            id="totp"
            v-model="vrchatTOTP"
            type="text"
            placeholder="Your 2FA secret or leave blank"
            @keyup.enter="submitVRChatLogin"
          />
          <small>Leave blank if you don't have 2FA enabled</small>
        </div>
        <button
          @click="submitVRChatLogin"
          class="submit-btn"
          :disabled="loggingIn || !vrchatUsername || !vrchatPassword"
        >
          {{ loggingIn ? 'Logging in...' : 'Login to VRChat' }}
        </button>
        <p v-if="loginError" class="error-msg">{{ loginError }}</p>
      </div>

      <!-- Login Options -->
      <div v-else class="login-options">
        <button @click="showVRChatForm = true" class="login-btn vrchat">
          <span class="icon">🎮</span>
          <span>{{ t('login.vrchat') }}</span>
        </button>
        <button @click="handleGuestLogin" class="login-btn guest">
          <span class="icon">👤</span>
          <span>{{ t('login.guest') }}</span>
        </button>
      </div>

      <div class="import-section">
        <p class="section-title">{{ t('login.importTitle') }}</p>
        <label for="vrcx-import" class="import-btn">
          <span class="icon">📥</span>
          <span>{{ t('login.importVRCX') }}</span>
          <input
            id="vrcx-import"
            type="file"
            accept=".sqlite3,.db"
            @change="handleImport"
            style="display: none"
          />
        </label>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useSocketStore } from '@/stores/socket';
import axios from 'axios';

const { t } = useI18n();
const router = useRouter();
const authStore = useAuthStore();
const socketStore = useSocketStore();

const showVRChatForm = ref(false);
const vrchatUsername = ref('');
const vrchatPassword = ref('');
const vrchatTOTP = ref('');
const loggingIn = ref(false);
const loginError = ref('');

async function submitVRChatLogin() {
  if (!vrchatUsername.value || !vrchatPassword.value) {
    loginError.value = 'Username and password are required';
    return;
  }

  loggingIn.value = true;
  loginError.value = '';

  try {
    const response = await axios.post('/api/vrchat/auth/login', {
      username: vrchatUsername.value,
      password: vrchatPassword.value,
      totpSecret: vrchatTOTP.value || undefined,
    });

    if (response.data.success) {
      // Store auth info
      authStore.login(response.data.accountId, {
        username: response.data.displayName || vrchatUsername.value,
        id: response.data.userId,
        accountId: response.data.accountId,
      });

      // Connect to WebSocket
      socketStore.connect();
      socketStore.subscribe('game-events', 'vrchat');

      // Navigate to home
      router.push('/');
    } else {
      loginError.value = response.data.error || 'Login failed';
    }
  } catch (error: any) {
    loginError.value = error.response?.data?.error || error.message || 'Login failed';
  } finally {
    loggingIn.value = false;
  }
}

async function handleGuestLogin() {
  // For now, just set a mock auth state
  authStore.login('guest-token', { username: 'Guest', id: 'guest' });
  socketStore.connect();
  socketStore.subscribe('game-events', 'vrchat');
  router.push('/');
}

async function handleImport(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];

  if (!file) return;

  const reader = new FileReader();
  reader.onload = async (e) => {
    const base64 = btoa(
      new Uint8Array(e.target?.result as ArrayBuffer).reduce(
        (data, byte) => data + String.fromCharCode(byte),
        ''
      )
    );

    try {
      const response = await axios.post('/api/import/vrcx', { database: base64 });
      if (response.data.success) {
        alert(`Import successful! Imported ${response.data.result.imported} records.`);
      }
    } catch (error) {
      alert('Import failed: ' + (error as Error).message);
    }
  };

  reader.readAsArrayBuffer(file);
}
</script>

<style lang="scss" scoped>
.login-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-box {
  background: #1a1a1a;
  border-radius: 1rem;
  padding: 3rem;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);

  .logo {
    font-size: 3rem;
    font-weight: 700;
    text-align: center;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 0.5rem;
  }

  .tagline {
    text-align: center;
    color: #aaa;
    margin-bottom: 2rem;
  }
}

.login-options {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
}

.login-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 1rem;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &.vrchat {
    background: #667eea;
    color: white;

    &:hover {
      background: #5568d3;
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
    }
  }

  &.guest {
    background: #2a2a2a;
    color: white;

    &:hover {
      background: #3a3a3a;
      transform: translateY(-2px);
    }
  }

  .icon {
    font-size: 1.5rem;
  }
}

.import-section {
  border-top: 1px solid #2a2a2a;
  padding-top: 1.5rem;

  .section-title {
    text-align: center;
    color: #aaa;
    font-size: 0.9rem;
    margin-bottom: 1rem;
  }
}

.import-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 0.75rem;
  background: #2a2a2a;
  border: 2px dashed #3a3a3a;
  border-radius: 0.5rem;
  color: #aaa;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: #667eea;
    color: #667eea;
    background: rgba(102, 126, 234, 0.1);
  }

  .icon {
    font-size: 1.25rem;
  }
}

.vrchat-form {
  .back-btn {
    background: none;
    border: none;
    color: #667eea;
    cursor: pointer;
    margin-bottom: 1rem;
    font-size: 1rem;
    padding: 0.5rem 0;

    &:hover {
      text-decoration: underline;
    }
  }

  h2 {
    color: white;
    margin-bottom: 1.5rem;
    text-align: center;
  }

  .form-group {
    margin-bottom: 1.25rem;

    label {
      display: block;
      color: #aaa;
      margin-bottom: 0.5rem;
      font-size: 0.9rem;
    }

    input {
      width: 100%;
      padding: 0.75rem;
      background: #2a2a2a;
      border: 1px solid #3a3a3a;
      border-radius: 0.5rem;
      color: white;
      font-size: 1rem;

      &:focus {
        outline: none;
        border-color: #667eea;
      }

      &::placeholder {
        color: #555;
      }
    }

    small {
      display: block;
      color: #666;
      margin-top: 0.25rem;
      font-size: 0.8rem;
    }
  }

  .submit-btn {
    width: 100%;
    padding: 1rem;
    background: #667eea;
    border: none;
    border-radius: 0.5rem;
    color: white;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;

    &:hover:not(:disabled) {
      background: #5568d3;
      transform: translateY(-2px);
      box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  .error-msg {
    color: #ff6b6b;
    text-align: center;
    margin-top: 1rem;
    font-size: 0.9rem;
  }
}
</style>
