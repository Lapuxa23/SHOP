import FileUpload from "./FileUpload";
import FocusInput from "./FocusInput";
import Counter from "./Counter";

export default function App() {
    return (
        <div style={{ padding: 30 }}>
            <FileUpload />
            <hr />
            <FocusInput />
            <hr />
            <Counter />
        </div>
    );
}
