import axios, { type AxiosResponse } from 'axios'
import type { League, LeaguesResponse, Season, SeasonsResponse } from '@/types'

// Create axios instance with base configuration
const api = axios.create({
  baseURL: 'https://www.thesportsdb.com/api/v1/json/3',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Simple in-memory cache
const cache = new Map<string, { data: any; timestamp: number }>()
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

function getCachedData<T>(key: string): T | null {
  const cached = cache.get(key)
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data
  }
  return null
}

function setCachedData<T>(key: string, data: T): void {
  cache.set(key, { data, timestamp: Date.now() })
}

export const apiService = {
  // Fetch all leagues
  async getAllLeagues(): Promise<League[]> {
    const cacheKey = 'all_leagues'
    const cached = getCachedData<League[]>(cacheKey)
    
    if (cached) {
      return cached
    }

    try {
      const response: AxiosResponse<LeaguesResponse> = await api.get('/all_leagues.php')
      const leagues = response.data.leagues || []
      setCachedData(cacheKey, leagues)
      return leagues
    } catch (error) {
      console.error('Error fetching leagues:', error)
      throw new Error('Failed to fetch leagues')
    }
  },

  // Fetch seasons for a specific league
  async getLeagueSeasons(leagueId: string): Promise<Season[]> {
    const cacheKey = `seasons_${leagueId}`
    const cached = getCachedData<Season[]>(cacheKey)
    
    if (cached) {
      return cached
    }

    try {
      const response: AxiosResponse<SeasonsResponse> = await api.get(
        `/search_all_seasons.php?badge=1&id=${leagueId}`
      )
      const seasons = response.data.seasons || []
      setCachedData(cacheKey, seasons)
      return seasons
    } catch (error) {
      console.error('Error fetching seasons:', error)
      throw new Error('Failed to fetch seasons')
    }
  },

  // Get unique sports from leagues
  getUniqueSports(leagues: League[]): string[] {
    const sports = new Set(leagues.map(league => league.strSport))
    return Array.from(sports).sort()
  },

  // Filter leagues based on search query and sport
  filterLeagues(leagues: League[], searchQuery: string, selectedSport: string): League[] {
    return leagues.filter(league => {
      const matchesSearch = !searchQuery || 
        league.strLeague.toLowerCase().includes(searchQuery.toLowerCase()) ||
        league.strLeagueAlternate.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesSport = !selectedSport || league.strSport === selectedSport
      
      return matchesSearch && matchesSport
    })
  }
}
