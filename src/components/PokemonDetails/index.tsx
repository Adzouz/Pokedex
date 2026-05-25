import React from 'react';
import { IPokemon } from '../../types';
import getTypeName from '../../utils/getTypeName';
import { NumberContainer, NameEN, NameFR, TypesList, TypeItem } from './styles';

const pokemonImages = import.meta.glob<{ default: string }>('../../assets/pokemon/*.png', { eager: true });
const typeImages = import.meta.glob<{ default: string }>('../../assets/types/*.png', { eager: true });

interface IPokemonItemProps {
    pokemon: IPokemon;
}

const PokemonItem = ({ pokemon }: IPokemonItemProps) => {
    const { id, name, types } = pokemon;
    const formattedId = id < 10 ? `00${id}` : id < 100 ? `0${id}` : id;

    const pokemonImage = pokemonImages[`../../assets/pokemon/${formattedId}.png`]?.default;

    const typesList = types.map((typeId: number) => {
        const typeImage = typeImages[`../../assets/types/${typeId}.png`]?.default;
        return typeImage && (
            <TypeItem key={`type-${typeId}`}><img src={typeImage} alt={getTypeName(typeId)} /></TypeItem>
        );
    });

    return (
        <>
            <NumberContainer>#{id}</NumberContainer>
            {pokemonImage && <img src={pokemonImage} alt={name.fr} />}
            <NameEN>{name.en}</NameEN>
            <NameFR>{name.fr}</NameFR>
            <TypesList>
                {typesList}
            </TypesList>
        </>
    )
}

export default PokemonItem;
