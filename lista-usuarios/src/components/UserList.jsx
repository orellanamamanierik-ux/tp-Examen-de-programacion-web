
import { useState, useEffect } from "react";

export default function UserList() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error("No se pudieron cargar los usuarios");
        }
        return respuesta.json();
      })
      .then((datos) => {
        setUsuarios(datos);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setCargando(false);
      });
  }, []);

  if (cargando) {
    return <p>Cargando...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div>
      <h2>Lista de usuarios</h2>

      {usuarios.map((usuario) => (
        <div key={usuario.id}>
          <h3>{usuario.name}</h3>
          <p>{usuario.email}</p>
        </div>
      ))}
    </div>
  );
}

