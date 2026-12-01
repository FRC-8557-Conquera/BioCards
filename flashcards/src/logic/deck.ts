/*
THE FUNCTIONALITY

SCALABLE CARDS
SHUFFLING CARDS(NO REPEATS)
*/

export type FlashCard={
    front:Front;
    back:string;
}

export type Front={
    image?:any;
    question:string;
}

export function shuffleDeck(deck:FlashCard[]) :FlashCard[]{
const shuffledCards = [...deck];
    for (let i=shuffledCards.length-1; i>0; i--) {
        const j = Math.floor(Math.random()*(i+1));
        const temp: FlashCard = shuffledCards[i];
        shuffledCards[i] = shuffledCards[j];
        shuffledCards[j] = temp;
    }
    return shuffledCards;
}

// EDIT THE DECK FURTHER HERE
export const deck:FlashCard[]=[
    {
        front:{
            image:"Example type",
            question:"Example type"
        },
        back:"Example type"
    }
];