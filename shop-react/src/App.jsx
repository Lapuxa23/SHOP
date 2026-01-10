import { useMemo, useState } from "react";
import "./index.css";

const products = [
    { id: 1, title: "Ноутбук" },
    { id: 2, title: "Смартфон" },
    { id: 3, title: "Наушники" },
];

export default function App() {
    const [page, setPage] = useState("register");

    const [regData, setRegData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [loginData, setLoginData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const isRegisterValid = useMemo(() => {
        return (
            regData.name &&
            regData.email &&
            regData.password &&
            regData.confirmPassword &&
            regData.password === regData.confirmPassword
        );
    }, [regData]);

    const isLoginValid = useMemo(() => {
        return loginData.name && loginData.email && loginData.password;
    }, [loginData]);

    return (
        <div className="app">
            {page === "register" && (
                <div className="card">
                    <h2>Регистрация</h2>

                    <input
                        placeholder="Имя"
                        value={regData.name}
                        onChange={(e) =>
                            setRegData({ ...regData, name: e.target.value })
                        }
                    />

                    <input
                        placeholder="Email"
                        value={regData.email}
                        onChange={(e) =>
                            setRegData({ ...regData, email: e.target.value })
                        }
                    />

                    <input
                        type="password"
                        placeholder="Пароль"
                        value={regData.password}
                        onChange={(e) =>
                            setRegData({ ...regData, password: e.target.value })
                        }
                    />

                    <input
                        type="password"
                        placeholder="Подтверждение пароля"
                        value={regData.confirmPassword}
                        onChange={(e) =>
                            setRegData({ ...regData, confirmPassword: e.target.value })
                        }
                    />

                    <button
                        disabled={!isRegisterValid}
                        onClick={() => setPage("products")}
                    >
                        Зарегистрироваться
                    </button>
                </div>
            )}

            {page === "login" && (
                <div className="card">
                    <h2>Вход</h2>

                    <input
                        placeholder="Имя"
                        value={loginData.name}
                        onChange={(e) =>
                            setLoginData({ ...loginData, name: e.target.value })
                        }
                    />

                    <input
                        placeholder="Email"
                        value={loginData.email}
                        onChange={(e) =>
                            setLoginData({ ...loginData, email: e.target.value })
                        }
                    />

                    <input
                        type="password"
                        placeholder="Пароль"
                        value={loginData.password}
                        onChange={(e) =>
                            setLoginData({ ...loginData, password: e.target.value })
                        }
                    />

                    <button
                        disabled={!isLoginValid}
                        onClick={() => setPage("products")}
                    >
                        Войти
                    </button>
                </div>
            )}

            {page === "products" && (
                <div className="products">
                    <div className="top">
                        <h2>Список товаров</h2>
                        <button onClick={() => setPage("login")}>Выйти</button>
                    </div>

                    <ul>
                        {products.map((p) => (
                            <li key={p.id}>{p.title}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
