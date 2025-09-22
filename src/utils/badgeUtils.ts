import type { Season } from '@/types'

/**
 * Extract year from season string
 * Handles various formats: "2023", "2023-24", "2023/24", "2023-2024", "2023/2024", "Season 2023"
 */
export function extractYear(seasonStr: string): number {
  if (!seasonStr) return 0
  
  // Handle year pairs like "2023-24", "2023/24", "2023-2024", "2023/2024"
  const yearPairMatch = seasonStr.match(/(\d{4})[-/](\d{2,4})/)
  if (yearPairMatch && yearPairMatch[1] && yearPairMatch[2]) {
    const firstYear = parseInt(yearPairMatch[1])
    const secondPart = yearPairMatch[2]
    // If second part is 2 digits, assume it's the next year
    if (secondPart.length === 2) {
      const secondYear = 2000 + parseInt(secondPart)
      return Math.max(firstYear, secondYear)
    } else {
      return Math.max(firstYear, parseInt(secondPart))
    }
  }
  
  // Handle single years like "2023", "2024"
  const singleYearMatch = seasonStr.match(/(\d{4})/)
  if (singleYearMatch && singleYearMatch[1]) {
    return parseInt(singleYearMatch[1])
  }
  
  // If no year found, return 0 (will be sorted last)
  return 0
}

/**
 * Validate if a badge URL is valid
 */
export function isValidBadge(badge: string | null | undefined): boolean {
  return !!(
    badge && 
    typeof badge === 'string' && 
    badge.trim() !== '' &&
    badge !== 'null' &&
    badge !== 'undefined'
  )
}

/**
 * Get the best available badge for a league from its seasons
 * Returns the latest season's badge, or falls back to any available badge
 */
export function getLeagueBadge(seasons: Season[]): { badge: string | null; season: string | null } {
  // Handle null, undefined, or empty arrays
  if (!seasons || !Array.isArray(seasons) || seasons.length === 0) {
    return { badge: null, season: null }
  }

  // Filter out invalid seasons and sort by year
  const validSeasons = seasons.filter(season => 
    season && 
    typeof season === 'object' && 
    season.strSeason && 
    typeof season.strSeason === 'string'
  )

  if (validSeasons.length === 0) {
    return { badge: null, season: null }
  }

  // Sort seasons to get the latest one
  const sortedSeasons = [...validSeasons].sort((a, b) => {
    const yearA = extractYear(a.strSeason)
    const yearB = extractYear(b.strSeason)
    return yearB - yearA // Sort descending (latest first)
  })

  // Find the latest season with a valid badge
  for (const season of sortedSeasons) {
    if (isValidBadge(season.strBadge)) {
      return { badge: season.strBadge!, season: season.strSeason }
    }
  }

  // If no season has a valid badge, try to find any season with a valid badge as fallback
  for (const season of validSeasons) {
    if (isValidBadge(season.strBadge)) {
      return { badge: season.strBadge!, season: season.strSeason }
    }
  }

  // If no season has a valid badge at all, return the latest season info anyway
  const latestSeason = sortedSeasons[0]
  return { badge: null, season: latestSeason?.strSeason || null }
}
