import { useRef } from "react";

export default function FocusInput() {
    const inputRef = useRef(null);

    const focusInput = () => {
        inputRef.current.focus();
    };

    return (
        <div>
            <h3>Фокус на input</h3>

            <input
                type="text"
                ref={inputRef}
                placeholder="Нажми кнопку для фокуса"
            />

            <br /><br />

            <button onClick={focusInput}>
                Фокус
            </button>
        </div>
    );
}
