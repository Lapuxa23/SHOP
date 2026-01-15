import { useRef } from "react";

export default function FileUpload() {
    const fileRef = useRef(null);

    const openFile = () => {
        fileRef.current.click();
    };

    const handleChange = (e) => {
        const file = e.target.files[0];
        console.log(file);
    };

    return (
        <div>
            <h3>Загрузка документа</h3>

            <input
                type="file"
                ref={fileRef}
                style={{ display: "none" }}
                onChange={handleChange}
            />

            <button onClick={openFile}>
                Выбрать файл
            </button>
        </div>
    );
}
