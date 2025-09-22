<template>
  <div class="leagues-view">
    <header class="app-header sl-elevation-2">
      <div class="header-content">
        <div class="logo-section">
          <div class="logo">⚽</div>
          <h1 class="app-title sl-title-large">Sports Leagues</h1>
        </div>
      </div>
    </header>
    
    <div class="filters-section sl-elevation-1">
      <div class="filters-content">
        <SearchBar />
        <SportFilter />
      </div>
    </div>
    
    <main class="app-main">
      <LeagueList />
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useLeaguesStore } from '@/stores/leagues'
import SearchBar from '@/components/SearchBar.vue'
import SportFilter from '@/components/SportFilter.vue'
import LeagueList from '@/components/LeagueList.vue'

const leaguesStore = useLeaguesStore()

onMounted(async () => {
  try {
    await leaguesStore.fetchLeagues()
  } catch (error) {
    console.error('Error fetching leagues:', error)
  }
})
</script>

<style scoped>
.leagues-view {
  min-height: 100vh;
  background: var(--sl-background);
  color: var(--sl-on-background);
}

.app-header {
  background: var(--sl-surface-container);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--sl-outline-variant);
  padding: var(--sl-spacing-md) 0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--sl-spacing-lg);
}

.logo-section {
  display: flex;
  align-items: center;
  gap: var(--sl-spacing-sm);
}

.logo {
  font-size: 1.5rem;
  filter: drop-shadow(0 0 5px var(--sl-primary));
}

.app-title {
  background: linear-gradient(135deg, var(--sl-primary), var(--sl-on-primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
}

.filters-section {
  position: sticky;
  top: 0;
  background: var(--sl-surface-container);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--sl-outline-variant);
  padding: var(--sl-spacing-md) 0;
  z-index: 100;
}

.filters-section .filters-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--sl-spacing-lg);
  display: flex;
  gap: var(--sl-spacing-md);
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
}

.app-main {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--sl-spacing-xl) var(--sl-spacing-lg);
}

/* Responsive design */
@media (max-width: 1024px) {
  .filters-section .filters-content {
    gap: var(--sl-spacing-sm);
  }
}

@media (max-width: 768px) {
  .filters-section .filters-content {
    flex-direction: column;
    align-items: stretch;
    padding: 0 var(--sl-spacing-md);
    gap: var(--sl-spacing-sm);
  }
  
  .app-main {
    padding: var(--sl-spacing-lg) var(--sl-spacing-md);
  }
  
  .header-content {
    padding: 0 var(--sl-spacing-md);
  }
}

@media (max-width: 480px) {
  .filters-section {
    padding: var(--sl-spacing-sm) 0;
  }
  
  .filters-section .filters-content {
    padding: 0 var(--sl-spacing-sm);
  }
  
  .logo {
    font-size: 1.25rem;
  }
}

/* High contrast mode */
@media (prefers-contrast: high) {
  .app-header {
    border-bottom: 2px solid var(--sl-outline);
  }
  
  .filters-section {
    border: 2px solid var(--sl-outline);
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .logo {
    animation: none;
  }
  
  * {
    transition: none !important;
  }
}
</style>