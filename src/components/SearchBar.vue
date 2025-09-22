<template>
  <div class="search-bar">
    <div class="search-input-container sl-state-layer">
      <div class="search-icon">🔍</div>
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search leagues..."
        class="search-input sl-body-large"
        @input="handleSearch"
        aria-label="Search for sports leagues"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useLeaguesStore } from '@/stores/leagues'
import { debounce } from '@/utils'

const leaguesStore = useLeaguesStore()
const searchQuery = ref('')

// Debounced search function for better performance
const debouncedSearch = debounce((query: string) => {
  leaguesStore.updateFilters({ searchQuery: query })
}, 300) // 300ms delay

const handleSearch = () => {
  debouncedSearch(searchQuery.value)
}

// Initialize with current store value
searchQuery.value = leaguesStore.filters.searchQuery

// Watch for external changes to search query (like URL updates or programmatic changes)
watch(() => leaguesStore.filters.searchQuery, (newValue) => {
  if (newValue !== searchQuery.value) {
    searchQuery.value = newValue
  }
})
</script>

<style scoped>
.search-bar {
  flex: 1;
}

.search-input-container {
  position: relative;
  max-width: 400px;
  background: var(--sl-surface-container-high);
  border: 1px solid var(--sl-outline-variant);
  border-radius: var(--sl-radius-lg);
  transition: all var(--sl-transition-medium);
}

.search-input-container:hover {
  border-color: var(--sl-outline);
  background: var(--sl-surface-container-highest);
}

.search-input-container:focus-within {
  border-color: var(--sl-primary);
  box-shadow: 0 0 0 2px var(--sl-primary-container);
  background: var(--sl-surface-container-highest);
}

.search-input {
  width: 100%;
  padding: var(--sl-spacing-md) var(--sl-spacing-md) var(--sl-spacing-md) 3rem;
  border: none;
  background: transparent;
  color: var(--sl-on-surface);
  font-weight: 400;
  transition: all var(--sl-transition-medium);
}

.search-input::placeholder {
  color: var(--sl-on-surface-variant);
}

.search-input:focus {
  outline: none;
}

.search-icon {
  position: absolute;
  left: var(--sl-spacing-md);
  top: 50%;
  transform: translateY(-50%);
  color: var(--sl-on-surface-variant);
  pointer-events: none;
  font-size: 1.2rem;
  transition: color var(--sl-transition-medium);
}

.search-input-container:focus-within .search-icon {
  color: var(--sl-primary);
}

/* Responsive design */
@media (max-width: 768px) {
  .search-input-container {
    max-width: 100%;
  }
}

/* High contrast mode */
@media (prefers-contrast: high) {
  .search-input-container {
    border: 2px solid var(--sl-outline);
  }
  
  .search-input-container:focus-within {
    border-color: var(--sl-primary);
    box-shadow: 0 0 0 3px var(--sl-primary-container);
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .search-input-container,
  .search-input,
  .search-icon {
    transition: none;
  }
}
</style>