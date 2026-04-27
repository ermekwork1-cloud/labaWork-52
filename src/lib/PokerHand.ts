import Card from "./Card.ts";

class PokerHand {
    private cards: Card[];

    constructor(cards: Card[]) {
        this.cards = cards;
    }

    getOutcome(): string {
        if (this.cards.length === 0) {
            return "";
        }

        const rankCounts = this.cards.reduce((acc: { [key: string]: number }, card) => {
            const rank = card.rank;
            if (acc[rank] === undefined) {
                acc[rank] = 1;
            } else {
                acc[rank] = acc[rank] + 1;
            }
            return acc;
        }, {});

        const suitCounts = this.cards.reduce((acc: { [key: string]: number }, card) => {
            const suit = card.suit;
            if (acc[suit] === undefined) {
                acc[suit] = 1;
            } else {
                acc[suit] = acc[suit] + 1;
            }
            return acc;
        }, {});

        const counts = Object.values(rankCounts);
        const suits = Object.values(suitCounts);

        if (suits.includes(5)) {
            return "Флэш";
        }

        if (counts.includes(4)) {
            return "Каре";
        }

        if (counts.includes(3) && counts.includes(2)) {
            return "Фулл-хаус";
        }

        if (counts.includes(3)) {
            return "Тройка";
        }

        const pairs = counts.filter((count) => count === 2).length;

        if (pairs === 2) {
            return "Две пары";
        }

        if (pairs === 1) {
            return "Одна пара";
        }

        return "Старшая карта";
    }
}

export default PokerHand;