import { useState } from "react";

export default function App() {
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [ok, setOk] = useState(false);

  function iniciar() {
    if (usuario === "admin" && clave === "1234") {
      setMensaje("Bienvenido " + usuario);
      setOk(true);
    } else {
      setMensaje("Usuario o contraseña incorrectos");
      setOk(false);
    }
  }

  return (
    <div className="fondo">
      <div className="card">
        <h1>🔐 Login</h1>
        <p className="sub">Acceso al sistema</p>

        <input
          type="text"
          placeholder="👤 Usuario"
          onChange={(e) => setUsuario(e.target.value)}
        />

        <input
          type="password"
          placeholder="🔑 Contraseña"
          onChange={(e) => setClave(e.target.value)}
        />

        <button onClick={iniciar}>
          Iniciar Sesión
        </button>

        {mensaje && (
          <div className={ok ? "msgOk" : "msgError"}>
            {mensaje}
          </div>
        )}

        <div className="hint">
          Demo: admin / 1234
        </div>
      </div>
    </div>
  );
}
