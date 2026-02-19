import type { Character } from '../types/Character';
import { CharacterCard } from './CharacterCard';

interface parametroslist {
  characters: Character[];
}

export const CharacterList = ({ characters }: parametroslist) => {
  return (
    <div className="character-list">
      {characters.map((char) => (
        <CharacterCard key={char.url} character={char} />
      ))}
    </div>
  );
};