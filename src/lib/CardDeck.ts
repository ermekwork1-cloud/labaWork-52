import Card from "./Card.ts"

class CardDeck {
    public cardDeck: Card [] = [];
    private suites: string[] = ["clubs", "hearts", "diams", "spades"];
    private ranks: string[] = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'j', 'q', 'k', 'a'];

    constructor() {
        this.suites.forEach(suite => {
            this.ranks.forEach(rank => {
                const card = new Card(rank, suite);
                this.cardDeck.push(card);
            })
        })
    }

    getCard(): Card {
       const randomNumber= Math.floor(Math.random() * this.cardDeck.length);
       const deleteElement = this.cardDeck.splice(randomNumber, 1);
       return deleteElement[0];
    }


    getCards(howMany:number) {
        const arrCards: Card[] = [];
        for (let i = 0; i < howMany; i++) {
            const card = this.getCard()
            arrCards.push(card);
        }
        return arrCards;
    }
}

export default CardDeck;