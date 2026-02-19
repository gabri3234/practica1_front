import type { Character } from '../types/Character';

interface Props {
  character: Character;
}

export const CharacterCard = ({ character }: Props) => {
  return (
    <div className="character-card">
      <h3>{character.name}</h3>
      <div className="card-details">
        
        <p><strong className="negrita">Género:</strong> {character.gender}</p>
        <p><strong className="negrita">Año Nacimiento:</strong> {character.birth_year}</p>
      </div>
    </div>
  );
};