import { useEffect, useState } from "react";
import axios from "axios";

function App() {
    const [cards, setCards] = useState([]);
    const [isModified, setIsModified] = useState(false);

    const fetchCards = async () => {
        try {
            const response = await axios.get("https://dummyjson.com/products");
            setCards(response.data.products);
            setIsModified(false);
        } catch (error) {
            console.error("Ошибка загрузки данных", error);
        }
    };

    useEffect(() => {
        fetchCards();
    }, []);

    const handleCardClick = (card) => {
        console.log(card);
    };

    const deleteCard = (id) => {
        setCards(cards.filter((card) => card.id !== id));
        setIsModified(true);
    };

    return (
        <div className="container">
            <div className="header">
                <h1>Мой список карточек</h1>

                {isModified && (
                    <button className="reload-btn" onClick={fetchCards}>
                        🔄
                    </button>
                )}
            </div>

            <div className="cards">
                {cards.map((card) => (
                    <div
                        key={card.id}
                        className="card"
                        onClick={() => handleCardClick(card)}
                    >
                        <button
                            className="delete-btn"
                            onClick={(e) => {
                                e.stopPropagation();
                                deleteCard(card.id);
                            }}
                        >
                            ❌
                        </button>

                        <img src={card.thumbnail} alt={card.title} />
                        <h3>{card.title}</h3>
                        <p>{card.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;
