import { useState } from "react";

export default function App() {
  const [valor, setValor] = useState("");
  const [tipo, setTipo] = useState("CtoF");
  const [resultado, setResultado] = useState("");

  function convertir() {
    if (valor === "") return;

    let r;

    if (tipo === "CtoF") {
      r = (valor * 9/5) + 32;
      setResultado(r.toFixed(2) + " °F");
    } else {
      r = (valor - 32) * 5/9;
      setResultado(r.toFixed(2) + " °C");
    }
  }

  return (
    <div className="fondo">
      <div className="card">
        <h1>Conversor</h1>
        <p className="sub">Temperatura</p>

        <input
          type="number"
          placeholder="Ingrese temperatura"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
        />

        <select
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
        >
          <option value="CtoF">Celsius → Fahrenheit</option>
          <option value="FtoC">Fahrenheit → Celsius</option>
        </select>

        <button onClick={convertir}>
          Convertir
        </button>

        {resultado && (
          <div className="resultadoBox">
            Resultado
            <div className="resultadoGrande">
              {resultado}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
