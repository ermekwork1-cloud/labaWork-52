interface CardProps {
    rank: '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'j' | 'q' | 'k' | 'a';
    suit: 'diams' | 'hearts' | 'clubs' | 'spades';
}

const Card = (props: CardProps) => {
    let cardSuit: string = '';
    if (props.suit === 'diams') {
        cardSuit = '♦';
    } else if (props.suit === 'hearts') {
        cardSuit = '♥'
    } else if (props.suit === 'clubs') {
        cardSuit = '♣'
    } else if (props.suit === 'spades') {
        cardSuit = '♠'
    }

    const cardClasses = `card rank-${props.rank} ${props.suit}`;

    return (
        <>
        <span className={cardClasses}>
    <span className="rank">{props.rank.toUpperCase()}</span>
    <span className="suit">{cardSuit}</span>
</span>
        </>
    );
};

export default Card;