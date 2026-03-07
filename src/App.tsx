import { useState } from 'react'
import './App.css'

function App() {
    const [name, setName] = useState("");
    const [boat, setBoat] = useState("Kajak");
    const [hours, setHours] = useState(1);
    const [kapok, setKapok] = useState(false);
    const [instructor, setInstructor] = useState(false);
    const [terms, setTerms] = useState(false);

    const calculateTotal = () => {
        let base = boat === "Kajak" ? 20 : boat === "Rower wodny" ? 35 : 150;
        let total = base * hours;
        if (instructor) total += 50 * hours;
        if (kapok) total += 5;
        return total;
    };

    return (
        <div className="container">
            <header>
                <h1>⚓ Mazurska Przystań</h1>
            </header>

            <main className="calculator">
                <section className="form-box">
                    <div className="input-group">
                        <label>Imię i nazwisko:</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
                    </div>

                    <div className="input-group">
                        <label>Wybierz sprzęt:</label>
                        <select value={boat} onChange={(e) => setBoat(e.target.value)}>
                            <option value="Kajak">Kajak</option>
                            <option value="Rower wodny">Rower wodny</option>
                            <option value="Omega">Omega</option>
                        </select>
                    </div>

                    <div className="input-group">
                        <label>Czas: <strong>{hours} h</strong></label>
                        <input type="range" min="1" max="8" value={hours} onChange={(e) => setHours(Number(e.target.value))} />
                    </div>

                    <div className="checkbox-group">
                        <label><input type="checkbox" checked={kapok} onChange={(e) => setKapok(e.target.checked)} /> Kapok (+5 zł)</label>
                        <br />
                        <label><input type="checkbox" checked={instructor} onChange={(e) => setInstructor(e.target.checked)} /> Instruktor (+50 zł/h)</label>
                    </div>

                    <div className="terms-group">
                        <label><input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} /> Akceptuję regulamin</label>
                    </div>
                </section>

                <section className="summary-box">
                    <h2>Podsumowanie</h2>
                    <p>Klient: <strong>{name}</strong></p>
                    <p>Sprzęt: <strong>{boat}</strong></p>
                    <p>Czas: <strong>{hours} h</strong></p>
                    <p>Dodatki: <strong>{kapok ? "Kapok, " : ""}{instructor ? "Instruktor" : ""}</strong></p>
                    <hr />
                    <h3>Suma: {calculateTotal()} zł</h3>
                    <button disabled={!name || !terms} onClick={() => alert("Zarezerwowano!")}>Zarezerwuj</button>
                </section>
            </main>
        </div>
    )
}

export default App