import { useState } from "react";

export default function App() {
  const [contador, setContador] = useState(0);

  return (
    <div style={styles.fondo}>
      <div style={styles.card}>
        <h1 style={styles.titulo}>Contador React</h1>

        <div style={styles.numero}>
          {contador}
        </div>

        <div style={styles.botones}>
          <button
            style={styles.btn}
            onClick={() => setContador(contador - 1)}
          >
            −
          </button>

          <button
            style={styles.btn}
            onClick={() => setContador(contador + 1)}
          >
            +
          </button>
        </div>

        <p style={styles.texto}>Contador inicia en 0</p>
      </div>
    </div>
  );
}

const styles = {
  fondo: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #fcd3ab, #312722)"
  },

  card: {
    background: "white",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0px 10px 30px rgba(0,0,0,0.2)",
    textAlign: "center",
    width: "320px"
  },

  titulo: {
    marginBottom: "20px"
  },

  numero: {
    fontSize: "60px",
    fontWeight: "bold",
    marginBottom: "25px"
  },

  botones: {
    display: "flex",
    gap: "20px",
    justifyContent: "center"
  },

  btn: {
    fontSize: "22px",
    padding: "12px 20px",
    borderRadius: "12px",
    border: "none",
    cursor: "pointer",
    background: "#432006",
    color: "white"
  },

  texto: {
    marginTop: "20px",
    color: "#4e3005"
  }
};
