<template>
  <div class="avatars">
    <div class="header">
      <h1>{{ t('avatars.title') }}</h1>
    </div>
    <div class="avatars-container">
      <p class="coming-soon">{{ t('avatars.comingSoon') }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
</script>

<style lang="scss" scoped>
.avatars {
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
}

.header {
  margin-bottom: 2rem;

  h1 {
    font-size: 2rem;
  }
}

.avatars-container {
  background: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 0.75rem;
  padding: 4rem;
}

.coming-soon {
  text-align: center;
  font-size: 1.5rem;
  color: #666;
}
</style>
