import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { League, Season, FilterState } from '@/types'
import { apiService } from '@/services/api'
import { getLeagueBadge } from '@/utils'

export const useLeaguesStore = defineStore('leagues', () => {
  // State
  const leagues = ref<League[]>([])
  const seasons = ref<Map<string, Season[]>>(new Map())
  const loading = ref(false)
  const error = ref<string | null>(null)
  const filters = ref<FilterState>({
    searchQuery: '',
    selectedSport: ''
  })

  // Getters
  const availableSports = computed(() => {
    return apiService.getUniqueSports(leagues.value)
  })

  const filteredLeagues = computed(() => {
    return apiService.filterLeagues(
      leagues.value,
      filters.value.searchQuery,
      filters.value.selectedSport
    )
  })

  const isLoading = computed(() => loading.value)
  const hasError = computed(() => error.value !== null)

  // Actions
  async function fetchLeagues() {
    loading.value = true
    error.value = null
    
    try {
      const data = await apiService.getAllLeagues()
      leagues.value = data
    } catch (err) {
      console.error('Error in fetchLeagues:', err)
      error.value = err instanceof Error ? err.message : 'An error occurred'
    } finally {
      loading.value = false
    }
  }

  async function fetchLeagueSeasons(leagueId: string) {
    // Check if we already have seasons for this league
    if (seasons.value.has(leagueId)) {
      return seasons.value.get(leagueId)!
    }

    try {
      const data = await apiService.getLeagueSeasons(leagueId)
      
      // Handle null, undefined, or invalid data
      if (!data || !Array.isArray(data)) {
        console.warn('Invalid seasons data received for league:', leagueId)
        seasons.value.set(leagueId, [])
        return []
      }

      // Filter out invalid season objects and ensure we have valid data
      const validSeasons = data.filter(season => 
        season && 
        typeof season === 'object' && 
        season.strBadge && 
        season.strSeason
      )

      seasons.value.set(leagueId, validSeasons)
      return validSeasons
    } catch (err) {
      console.error('Error fetching seasons:', err)
      seasons.value.set(leagueId, [])
      return []
    }
  }

  function updateFilters(newFilters: Partial<FilterState>) {
    filters.value = { ...filters.value, ...newFilters }
  }

  function clearFilters() {
    filters.value = {
      searchQuery: '',
      selectedSport: ''
    }
  }

  function getLeagueBadgeInfo(leagueId: string): { badge: string | null; season: string | null } {
    const leagueSeasons = seasons.value.get(leagueId)
    return getLeagueBadge(leagueSeasons || [])
  }

  return {
    // State
    leagues,
    seasons,
    loading,
    error,
    filters,
    
    // Getters
    availableSports,
    filteredLeagues,
    isLoading,
    hasError,
    
    // Actions
    fetchLeagues,
    fetchLeagueSeasons,
    updateFilters,
    clearFilters,
    getLeagueBadgeInfo
  }
})
