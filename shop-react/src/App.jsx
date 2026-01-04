import { useState } from "react";

const products = [
    {
        id: 1,
        title: "Ноутбук",
        image: "https://via.placeholder.com/150"
    },
    {
        id: 2,
        title: "Смартфон",
        image: "https://via.placeholder.com/150"
    },
    {
        id: 3,
        title: "Наушники",
        image: "https://via.placeholder.com/150"
    }
];

function App() {
    const [cart, setCart] = useState([]);

    const addToCart = (product) => {
        console.log(product.id, product.title);
        setCart([...cart, product]);
    };

    return (
        <div className="container">
            <h1>Интернет-магазин</h1>

            <div className="products">
                {products.map((product) => (
                    <div className="card" key={product.id}>
                        <img src={product.image} alt={product.title} />
                        <h3>{product.title}</h3>
                        <button onClick={() => addToCart(product)}>
                            Добавить в корзину
                        </button>
                    </div>
                ))}
            </div>

            <h2>Корзина</h2>

            {cart.length === 0 ? (
                <p>Корзина пуста</p>
            ) : (
                <ul>
                    {cart.map((item, index) => (
                        <li key={index}>{item.title}</li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default App;
