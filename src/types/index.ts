export interface League {
  idLeague: string
  strLeague: string
  strSport: string
  strLeagueAlternate: string
}

export interface Season {
  idSeason: string
  strSeason: string
  strBadge: string
}

export interface LeaguesResponse {
  leagues: League[]
}

export interface SeasonsResponse {
  seasons: Season[]
}

export interface FilterState {
  searchQuery: string
  selectedSport: string
}
