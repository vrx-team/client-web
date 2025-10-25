<template>
  <div class="accounts">
    <div class="header">
      <h1>{{ t('accounts.title') }}</h1>
      <button class="btn-primary" @click="showAddAccount = true">
        <span class="icon">➕</span>
        {{ t('accounts.addAccount') }}
      </button>
    </div>

    <div class="accounts-container">
      <div v-if="accounts.length === 0" class="empty-state">
        <div class="empty-icon">👤</div>
        <p>{{ t('accounts.empty') }}</p>
      </div>

      <div v-else class="accounts-list">
        <div v-for="account in accounts" :key="account.id" class="account-card">
          <div class="account-header">
            <div class="account-info">
              <div class="game-badge" :class="account.game">
                {{ getGameName(account.game) }}
              </div>
              <div class="account-name">{{ account.display_name || account.username }}</div>
              <div class="account-username">@{{ account.username }}</div>
            </div>
            <div class="account-actions">
              <button
                @click="toggleAccount(account)"
                class="toggle-btn"
                :class="{ active: account.is_active }"
              >
                {{ account.is_active ? t('accounts.active') : t('accounts.inactive') }}
              </button>
              <button @click="deleteAccount(account)" class="delete-btn">
                <span class="icon">🗑️</span>
              </button>
            </div>
          </div>
          <div v-if="account.last_login" class="account-meta">
            <span>{{ t('accounts.lastLogin') }}: {{ formatTime(account.last_login) }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Add Account Modal -->
    <div v-if="showAddAccount" class="modal-overlay" @click="showAddAccount = false">
      <div class="modal-content" @click.stop>
        <h2>{{ t('accounts.addAccount') }}</h2>
        <div class="form-group">
          <label>{{ t('accounts.game') }}</label>
          <select v-model="newAccount.game" class="form-control">
            <option value="vrchat">VRChat</option>
            <option value="chillout">ChilloutVR</option>
          </select>
        </div>
        <div class="form-group">
          <label>{{ t('accounts.username') }}</label>
          <input v-model="newAccount.username" type="text" class="form-control" />
        </div>
        <div class="form-group">
          <label>{{ t('accounts.displayName') }}</label>
          <input v-model="newAccount.display_name" type="text" class="form-control" />
        </div>
        <div class="modal-actions">
          <button @click="showAddAccount = false" class="btn-secondary">
            {{ t('common.cancel') }}
          </button>
          <button @click="addAccount" class="btn-primary">
            {{ t('common.add') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import axios from 'axios';
import dayjs from 'dayjs';

const { t } = useI18n();

const accounts = ref<any[]>([]);
const showAddAccount = ref(false);
const newAccount = ref({
  game: 'vrchat',
  username: '',
  display_name: '',
});

function getGameName(game: string): string {
  const names: Record<string, string> = {
    vrchat: 'VRChat',
    chillout: 'ChilloutVR',
  };
  return names[game] || game;
}

function formatTime(timestamp: string): string {
  return dayjs(timestamp).format('MMM DD, YYYY HH:mm');
}

async function fetchAccounts() {
  try {
    const response = await axios.get('/api/accounts');
    if (response.data.success) {
      accounts.value = response.data.data;
    }
  } catch (error) {
    console.error('Failed to fetch accounts:', error);
  }
}

async function addAccount() {
  try {
    await axios.post('/api/accounts', newAccount.value);
    showAddAccount.value = false;
    newAccount.value = { game: 'vrchat', username: '', display_name: '' };
    await fetchAccounts();
  } catch (error) {
    console.error('Failed to add account:', error);
    alert('Failed to add account');
  }
}

async function toggleAccount(account: any) {
  try {
    await axios.put(`/api/accounts/${account.id}/toggle`);
    await fetchAccounts();
  } catch (error) {
    console.error('Failed to toggle account:', error);
  }
}

async function deleteAccount(account: any) {
  if (!confirm(`Delete account ${account.username}?`)) return;

  try {
    await axios.delete(`/api/accounts/${account.id}`);
    await fetchAccounts();
  } catch (error) {
    console.error('Failed to delete account:', error);
  }
}

onMounted(() => {
  fetchAccounts();
});
</script>

<style lang="scss" scoped>
.accounts {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;

  h1 {
    font-size: 2rem;
  }
}

.btn-primary {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: #667eea;
  border: none;
  border-radius: 0.5rem;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #5568d3;
    transform: translateY(-2px);
  }
}

.accounts-container {
  background: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 0.75rem;
  padding: 1.5rem;
  min-height: 400px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem;
  color: #666;

  .empty-icon {
    font-size: 4rem;
    margin-bottom: 1rem;
  }
}

.accounts-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.account-card {
  background: #222;
  border: 1px solid #2a2a2a;
  border-radius: 0.5rem;
  padding: 1.5rem;
  transition: all 0.2s;

  &:hover {
    border-color: #667eea;
  }
}

.account-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.account-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.game-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;

  &.vrchat {
    background: #667eea;
    color: white;
  }

  &.chillout {
    background: #f59e0b;
    color: white;
  }
}

.account-name {
  font-weight: 600;
  font-size: 1.1rem;
}

.account-username {
  color: #666;
  font-size: 0.9rem;
}

.account-actions {
  display: flex;
  gap: 0.5rem;
}

.toggle-btn {
  padding: 0.5rem 1rem;
  background: #333;
  border: 1px solid #444;
  border-radius: 0.5rem;
  color: #888;
  cursor: pointer;
  transition: all 0.2s;

  &.active {
    background: #4ade80;
    border-color: #4ade80;
    color: white;
  }

  &:hover {
    background: #444;
  }
}

.delete-btn {
  padding: 0.5rem 0.75rem;
  background: #ef4444;
  border: none;
  border-radius: 0.5rem;
  color: white;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #dc2626;
  }
}

.account-meta {
  font-size: 0.85rem;
  color: #666;
  margin-top: 0.5rem;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 0.75rem;
  padding: 2rem;
  width: 100%;
  max-width: 500px;

  h2 {
    margin-bottom: 1.5rem;
  }
}

.form-group {
  margin-bottom: 1rem;

  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
  }
}

.form-control {
  width: 100%;
  padding: 0.75rem;
  background: #222;
  border: 1px solid #2a2a2a;
  border-radius: 0.5rem;
  color: white;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.btn-secondary {
  padding: 0.75rem 1.5rem;
  background: #333;
  border: none;
  border-radius: 0.5rem;
  color: white;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #444;
  }
}
</style>
