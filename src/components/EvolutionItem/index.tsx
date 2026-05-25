import React from 'react';
import { IEvolutionDetailed } from '../../types';
import getItemName from '../../utils/getItemName';
import getLureName from '../../utils/getLureName';
import PokemonDetails from '../PokemonDetails';
import {
    EvolutionItemContainer,
    Level,
    ConditionsEvolution,
    ArrowsEvolution,
    PokemonDetailsContent,
    Candies,
    ConditionItem
} from './styles';
import arrowsIcon from '../../assets/icons/arrows.svg';
import candyImage from '../../assets/icons/candy.png';

const itemImages = import.meta.glob<{ default: string }>('../../assets/items/*.png', { eager: true });
const lureImages = import.meta.glob<{ default: string }>('../../assets/lures/*.png', { eager: true });

interface IEvolutionItemProps {
    evolutionDetailed: IEvolutionDetailed;
    level: number
}

const EvolutionItem = ({ evolutionDetailed, level }: IEvolutionItemProps) => {
    return (
        <EvolutionItemContainer key={`evolution-${evolutionDetailed.id}`}>
            <Level>{level}</Level>
            <ConditionsEvolution>
                <ArrowsEvolution src={arrowsIcon} alt="" />
                {evolutionDetailed.conditions.candies && <Candies>
                    <img src={candyImage} alt="Candies" />
                    x{evolutionDetailed.conditions.candies}
                </Candies>}
                {evolutionDetailed.conditions.item && <ConditionItem>
                    +<img src={itemImages[`../../assets/items/${evolutionDetailed.conditions.item}.png`]?.default} alt={getItemName(evolutionDetailed.conditions.item)} />
                </ConditionItem>}
                {evolutionDetailed.conditions.lure && <ConditionItem>
                    +<img src={lureImages[`../../assets/lures/${evolutionDetailed.conditions.lure}.png`]?.default} alt={getLureName(evolutionDetailed.conditions.lure)} />
                </ConditionItem>}
                {evolutionDetailed.conditions.walk && <ConditionItem>
                    +&nbsp;<strong>{evolutionDetailed.conditions.walk}km</strong>
                </ConditionItem>}
                <ArrowsEvolution src={arrowsIcon} alt="" />
            </ConditionsEvolution>
            <PokemonDetailsContent>
                <PokemonDetails pokemon={evolutionDetailed} />
            </PokemonDetailsContent>
        </EvolutionItemContainer>
    )
};

export default EvolutionItem;
