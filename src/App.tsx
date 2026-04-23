import './App.css'
import Card from "./Card.tsx";
import CardDeck from "./lib/CardDeck.ts";

const App = () =>  {
    const createCardDeck = new CardDeck();
    createCardDeck.getCards(5)
    console.log(createCardDeck.cardDeck);
   return (
       <div className={'playingCards faceImages'}>
           <Card rank={"q"} suit={"clubs"}/>
       </div>
   )
}

export default App
