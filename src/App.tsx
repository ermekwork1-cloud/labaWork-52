import './App.css'
import CardPoker from "./CardPoker.tsx";
import CardDeck from "./lib/CardDeck.ts";
import Card from "./lib/Card.ts";
import {useState} from "react";

const App = () =>  {
    const [cards, setCards] = useState<Card[]>([]);


    const getDecksOfCardsBtn = () => {
        const createCardDeck = new CardDeck();
        const decksOfCards = createCardDeck.getCards(5);
        setCards(decksOfCards);
    }

    if (cards.length === 0) {
        return <button onClick={getDecksOfCardsBtn}>Раздать карты</button>
    }


   return (
       <div className={'playingCards faceImages'}>
           <CardPoker rank={cards[0].rank} suit={cards[0].suit} />
           <CardPoker rank={cards[1].rank} suit={cards[1].suit} />
           <CardPoker rank={cards[2].rank} suit={cards[2].suit} />
           <CardPoker rank={cards[3].rank} suit={cards[3].suit} />
           <CardPoker rank={cards[4].rank} suit={cards[4].suit} />
       </div>
   )
}

export default App
