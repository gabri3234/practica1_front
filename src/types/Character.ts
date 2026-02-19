export interface Character {
  name: string;
  gender: string;
  birth_year: string;
  url: string;
}

export interface SwapiResponse {
  next: string | null;
  results: Character[];
}