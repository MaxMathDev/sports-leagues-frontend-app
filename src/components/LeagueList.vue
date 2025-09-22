<template>
  <div class="league-list">
    <div v-if="leaguesStore.isLoading" class="loading-state">
      <div class="loading-spinner"></div>
      <p>Loading leagues...</p>
    </div>
    
    <div v-else-if="leaguesStore.hasError" class="error-state">
      <div class="error-icon">⚠️</div>
      <h3>Error Loading Leagues</h3>
      <p>{{ leaguesStore.error }}</p>
      <button @click="retry" class="retry-button">
        Try Again
      </button>
    </div>
    
    <div v-else-if="leaguesStore.filteredLeagues.length === 0" class="empty-state">
      <div class="empty-icon">🏆</div>
      <h3>No Leagues Found</h3>
      <p v-if="leaguesStore.filters.searchQuery || leaguesStore.filters.selectedSport">
        No leagues match your current filters. Try adjusting your search or sport filter.
      </p>
      <p v-else>
        No leagues are available at the moment.
      </p>
      <button v-if="leaguesStore.filters.searchQuery || leaguesStore.filters.selectedSport" @click="leaguesStore.clearFilters" class="clear-filters-button">
        Clear Filters
      </button>
    </div>
    
    <div v-else class="leagues-grid">
      <LeagueCard
        v-for="league in leaguesStore.filteredLeagues"
        :key="league.idLeague"
        :league="league"
      />
    </div>
    
    <div v-if="leaguesStore.filteredLeagues.length > 0" class="results-info">
      <p>
        Showing {{ leaguesStore.filteredLeagues.length }} of {{ leaguesStore.leagues.length }} leagues
        <span v-if="leaguesStore.filters.searchQuery || leaguesStore.filters.selectedSport">
          (filtered)
        </span>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useLeaguesStore } from '@/stores/leagues'
import LeagueCard from './LeagueCard.vue'

const leaguesStore = useLeaguesStore()

const retry = () => {
  leaguesStore.fetchLeagues()
}
</script>

<style scoped>
.league-list {
  width: 100%;
}

.loading-state,
.error-state,
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 1rem;
  text-align: center;
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  margin: 1rem;
}

.loading-spinner {
  width: 50px;
  height: 50px;
  border: 3px solid rgba(255, 255, 255, 0.1);
  border-top: 3px solid #00d4ff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 1.5rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.error-icon,
.empty-icon {
  font-size: 4rem;
  margin-bottom: 1.5rem;
  filter: drop-shadow(0 0 10px rgba(0, 212, 255, 0.3));
}

.error-state h3,
.empty-state h3 {
  font-size: 1.75rem;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 0.75rem 0;
}

.error-state p,
.empty-state p {
  color: rgba(255, 255, 255, 0.7);
  margin: 0 0 2rem 0;
  max-width: 500px;
  line-height: 1.6;
}

.retry-button,
.clear-filters-button {
  background: linear-gradient(135deg, #00d4ff, #0099cc);
  color: #ffffff;
  border: none;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 212, 255, 0.2);
}

.retry-button:hover,
.clear-filters-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 212, 255, 0.3);
}

.leagues-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--sl-spacing-lg);
  margin-bottom: var(--sl-spacing-xl);
  align-items: start;
}

.results-info {
  text-align: center;
  padding: 1.5rem;
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.95rem;
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  margin: 0 1rem 2rem 1rem;
}

.results-info span {
  color: #00d4ff;
  font-weight: 600;
}

@media (max-width: 768px) {
  .leagues-grid {
    grid-template-columns: 1fr;
    gap: var(--sl-spacing-md);
  }
  
  .loading-state,
  .error-state,
  .empty-state {
    margin: 0.5rem;
    padding: 3rem 1rem;
  }
  
  .results-info {
    margin: 0 0.5rem 1.5rem 0.5rem;
  }
}

@media (max-width: 480px) {
  .loading-state,
  .error-state,
  .empty-state {
    padding: 2.5rem 1rem;
  }
  
  .error-icon,
  .empty-icon {
    font-size: 3rem;
  }
  
  .error-state h3,
  .empty-state h3 {
    font-size: 1.5rem;
  }
  
  .retry-button,
  .clear-filters-button {
    padding: 0.875rem 1.5rem;
    font-size: 0.95rem;
  }
}
</style>
