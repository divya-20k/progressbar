import { useState } from "react";
import ProgressBar from "./components/ProgressBar";

function App() {
    const [complete, setComplete] = useState(false);
    
    return (
        <div className="app">
            <h1>Progress Bar Demo</h1>
            <ProgressBar setComplete={setComplete} />
            {complete ? (
                <div style={{ color: 'green', marginTop: '20px' }}>Success! Loading complete.</div>
            ) : (
                <div style={{ color: 'gray', marginTop: '20px' }}>Loading... Please wait</div>
            )}
        </div>
    );
}

export default App;