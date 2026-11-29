/*
THE FUNCTIONALITY

SCALABLE CARDS
SHUFFLING CARDS(NO REPEATS)
*/

type FlashCard={
    front:Front;
    back:string;
}

type Front={
    image?:any;
    question:string;
}

let deck:FlashCard[]=[
    {
        front:{
            image:"Example type",
            question:"Example type"
        },
        back:"Example type"
    }
];

function shuffleDeck(deck:FlashCard[]){
    for(let i=deck.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i + 1));
        let temp:FlashCard=deck[i];
        deck[i]=deck[j];
        deck[j]=temp;
    }
}

