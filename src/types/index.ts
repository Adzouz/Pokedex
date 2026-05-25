export type ILangs = 'en' | 'fr';

export interface ILangsValues {
    en: string;
    fr: string;
}

export interface IPokemon {
    id: number;
    name: ILangsValues;
    types: number[];
    evolutions?: IEvolution[];
}

export interface IEvolutionsConditions {
    candies?: number;
    item?: number;
    lure?: number;
    walk?: number;
}

export interface IEvolution {
    id: number;
    conditions: IEvolutionsConditions;
}

export interface IEvolutionDetailed extends IPokemon {
    conditions: IEvolutionsConditions;
}

export interface IType {
    id: number;
    name: ILangsValues;
    strengths: number[];
}

export interface IItem {
    id: number;
    name: ILangsValues;
}

export interface ILure {
    id: number;
    name: ILangsValues;
}