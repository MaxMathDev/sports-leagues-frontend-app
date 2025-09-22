<template>
  <div
    class="league-card sl-elevation-2"
    :class="{ 'loading': isLoadingBadge, 'has-badge': badgeInfo.badge }"
    @click="handleLeagueClick"
  >
    <div class="card-content">
      <!-- Badge Area - Always present with consistent size -->
      <div class="league-badge">
        <!-- Badge Image -->
        <img
          v-if="badgeInfo.badge"
          :src="badgeInfo.badge"
          :alt="`${league.strLeague} badge`"
          @error="handleImageError"
          class="badge-image"
        />
        
        <!-- Loading State -->
        <div v-else-if="isLoadingBadge" class="badge-loading">
          <div class="loading-spinner"></div>
          <span class="loading-text">Loading...</span>
        </div>
        
        <!-- Load Badge Button -->
        <div v-else-if="!hasSeasonsLoaded" class="badge-placeholder">
          <div class="placeholder-icon">🏆</div>
          <span class="placeholder-text">Load Badge</span>
        </div>
        
        <!-- No Badge Available -->
        <div v-else class="badge-no-available">
          <div class="no-badge-icon">🚫</div>
          <span class="no-badge-text">No Badge</span>
        </div>
        
        <!-- Season Overlay - Always show if available -->
        <div v-if="badgeInfo.season" class="season-overlay">
          <span class="season-text">{{ badgeInfo.season }}</span>
        </div>
      </div>
      
      <!-- League Info -->
      <div class="league-info">
        <div class="sport-badge">{{ league.strSport }}</div>
        <h3 class="league-name sl-title-medium">{{ league.strLeague }}</h3>
        <p v-if="league.strLeagueAlternate" class="league-alternate sl-body-small">
          {{ league.strLeagueAlternate }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { League } from '@/types'
import { useLeaguesStore } from '@/stores/leagues'

interface Props {
  league: League
}

const props = defineProps<Props>()
const leaguesStore = useLeaguesStore()

const isLoadingBadge = ref(false)

// Check if seasons have been loaded for this league
const hasSeasonsLoaded = computed(() => {
  return leaguesStore.seasons.has(props.league.idLeague)
})

// Use computed to get badge info from store, but only if seasons are loaded
const badgeInfo = computed(() => {
  if (!hasSeasonsLoaded.value) {
    return { badge: null, season: null }
  }
  return leaguesStore.getLeagueBadgeInfo(props.league.idLeague)
})

const handleLeagueClick = async () => {
  if (badgeInfo.value.badge || hasSeasonsLoaded.value || isLoadingBadge.value) return // Already loaded or loading
  
  isLoadingBadge.value = true
  
  try {
    await leaguesStore.fetchLeagueSeasons(props.league.idLeague)
  } catch (error) {
    console.error('Error loading badge:', error)
  } finally {
    isLoadingBadge.value = false
  }
}

const handleImageError = () => {
  // If image fails to load, we could try to get a fallback badge
  // For now, we'll just let the store handle it
}
</script>

<style scoped>
.league-card {
  background: var(--sl-surface-container);
  border: 1px solid var(--sl-outline-variant);
  border-radius: var(--sl-radius-lg);
  overflow: hidden;
  transition: all var(--sl-transition-medium);
  cursor: pointer;
  /* Fixed dimensions to prevent size jumps */
  width: 100%;
  height: 280px;
  display: flex;
  flex-direction: column;
}

.league-card:hover {
  border-color: var(--sl-primary);
  box-shadow: var(--sl-elevation-4);
  transform: translateY(-4px);
}

.league-card:hover .league-badge {
  background: var(--sl-surface-container-highest);
}

.league-card:hover .badge-placeholder {
  color: var(--sl-primary);
}

.league-card:hover .placeholder-icon {
  opacity: 1;
  transform: scale(1.1);
}

.league-card.loading {
  opacity: 0.8;
}

.card-content {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: var(--sl-spacing-md);
}

/* Badge Area - Fixed size */
.league-badge {
  position: relative;
  width: 100%;
  height: 120px;
  background: var(--sl-surface-container-high);
  border-radius: var(--sl-radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--sl-spacing-md);
  overflow: hidden;
  transition: all var(--sl-transition-medium);
}

.badge-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: var(--sl-radius-md);
  transition: all var(--sl-transition-medium);
}

.badge-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--sl-spacing-sm);
  color: var(--sl-on-surface-variant);
}

.loading-spinner {
  width: 24px;
  height: 24px;
  border: 2px solid var(--sl-outline-variant);
  border-top: 2px solid var(--sl-primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading-text {
  font-size: var(--sl-font-size-body-small);
  color: var(--sl-on-surface-variant);
}

.badge-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--sl-spacing-sm);
  color: var(--sl-on-surface-variant);
  transition: all var(--sl-transition-medium);
}

.placeholder-icon {
  font-size: 2rem;
  opacity: 0.7;
}

.placeholder-text {
  font-size: var(--sl-font-size-body-small);
  font-weight: 500;
}

.badge-no-available {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--sl-spacing-sm);
  color: var(--sl-on-surface-variant);
}

.no-badge-icon {
  font-size: 1.5rem;
  opacity: 0.6;
}

.no-badge-text {
  font-size: var(--sl-font-size-body-small);
  opacity: 0.8;
}

/* Season Overlay */
.season-overlay {
  position: absolute;
  bottom: var(--sl-spacing-xs);
  right: var(--sl-spacing-xs);
  background: var(--sl-primary);
  color: var(--sl-on-primary);
  padding: var(--sl-spacing-xs) var(--sl-spacing-sm);
  border-radius: var(--sl-radius-sm);
  font-size: var(--sl-font-size-label-small);
  font-weight: 500;
  backdrop-filter: blur(10px);
  box-shadow: var(--sl-elevation-1);
}

/* League Info */
.league-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--sl-spacing-sm);
}

.sport-badge {
  background: var(--sl-primary-container);
  color: var(--sl-on-primary-container);
  padding: var(--sl-spacing-xs) var(--sl-spacing-sm);
  border-radius: var(--sl-radius-sm);
  font-size: var(--sl-font-size-label-small);
  font-weight: 500;
  align-self: flex-start;
}

.league-name {
  color: var(--sl-on-surface);
  margin: 0;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color var(--sl-transition-medium);
}

.league-card:hover .league-name {
  color: var(--sl-primary);
}

.league-alternate {
  color: var(--sl-on-surface-variant);
  margin: 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Responsive design */
@media (max-width: 768px) {
  .league-card {
    height: 260px;
  }
  
  .league-badge {
    height: 100px;
  }
  
  .placeholder-icon {
    font-size: 1.5rem;
  }
}

@media (max-width: 480px) {
  .league-card {
    height: 240px;
  }
  
  .league-badge {
    height: 80px;
  }
  
  .card-content {
    padding: var(--sl-spacing-sm);
  }
}

/* High contrast mode */
@media (prefers-contrast: high) {
  .league-card {
    border: 2px solid var(--sl-outline);
  }
  
  .league-badge {
    border: 1px solid var(--sl-outline-variant);
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .league-card,
  .league-badge,
  .badge-image,
  .badge-placeholder,
  .loading-spinner {
    transition: none;
    animation: none;
  }
  
  .league-card:hover {
    transform: none;
  }
  
  .league-badge:hover {
    transform: none;
  }
}
</style>