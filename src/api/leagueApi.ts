import axios from 'axios';
import type { LeaguesResponse, SeasonsResponse } from '../types/league';

const BASE_URL = 'https://www.thesportsdb.com/api/v1/json/3';

export const fetchAllLeagues = async (): Promise<LeaguesResponse> => {
  const response = await axios.get<LeaguesResponse>(`${BASE_URL}/all_leagues.php`);
  return response.data;
};

export const fetchSeasonBadge = async (leagueId: string): Promise<SeasonsResponse> => {
  const response = await axios.get<SeasonsResponse>(
    `${BASE_URL}/search_all_seasons.php?badge=1&id=${leagueId}`
  );
  return response.data;
};
