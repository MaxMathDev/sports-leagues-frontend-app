<template>
  <div class="sport-filter">
    <select
      id="sport-select"
      v-model="selectedSport"
      class="sport-select sl-body-large sl-state-layer"
      @change="handleSportChange"
      aria-label="Filter leagues by sport type"
    >
      <option value="">All Sports</option>
      <option
        v-for="sport in leaguesStore.availableSports"
        :key="sport"
        :value="sport"
      >
        {{ sport }}
      </option>
    </select>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useLeaguesStore } from '@/stores/leagues'

const leaguesStore = useLeaguesStore()
const selectedSport = ref('')

const handleSportChange = () => {
  leaguesStore.updateFilters({ selectedSport: selectedSport.value })
}

// Initialize with current store value
selectedSport.value = leaguesStore.filters.selectedSport

// Watch for external changes to selected sport (like URL updates or programmatic changes)
watch(() => leaguesStore.filters.selectedSport, (newValue) => {
  if (newValue !== selectedSport.value) {
    selectedSport.value = newValue
  }
})
</script>

<style scoped>
.sport-filter {
  flex: 1;
  max-width: 400px;
}

.sport-select {
  width: 100%;
  padding: var(--sl-spacing-md) var(--sl-spacing-md) var(--sl-spacing-md) 3rem;
  border: 1px solid var(--sl-outline-variant);
  border-radius: var(--sl-radius-lg);
  background: var(--sl-surface-container-high);
  color: var(--sl-on-surface);
  font-weight: 400;
  cursor: pointer;
  transition: all var(--sl-transition-medium);
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23938f99' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6,9 12,15 18,9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right var(--sl-spacing-md) center;
  background-size: 1rem;
  padding-right: 2.5rem;
  position: relative;
}

.sport-select::before {
  content: '🏆';
  position: absolute;
  left: var(--sl-spacing-md);
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  font-size: 1.2rem;
}

.sport-select:hover {
  border-color: var(--sl-outline);
  background-color: var(--sl-surface-container-highest);
}

.sport-select:focus {
  outline: none;
  border-color: var(--sl-primary);
  box-shadow: 0 0 0 2px var(--sl-primary-container);
  background-color: var(--sl-surface-container-highest);
}

.sport-select option {
  background: var(--sl-surface-container-high);
  color: var(--sl-on-surface);
  padding: var(--sl-spacing-sm);
}

/* Responsive design */
@media (max-width: 768px) {
  .sport-filter {
    max-width: 100%;
  }
}

/* High contrast mode */
@media (prefers-contrast: high) {
  .sport-select {
    border: 2px solid var(--sl-outline);
  }
  
  .sport-select:focus {
    border-color: var(--sl-primary);
    box-shadow: 0 0 0 3px var(--sl-primary-container);
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .sport-select,
  .filter-label {
    transition: none;
  }
}
</style>