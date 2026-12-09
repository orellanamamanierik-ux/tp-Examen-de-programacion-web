import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import UserList from './components/UserList'
import { useEffect, useState } from 'react'

function App() {
 
  const [archivoUsuarios, setArchivoUsuarios] = useState(null)
  

  useEffect(() => {
    async function traerUsuarios() {
      const usuarios = await fetch("https://jsonplaceholder.typicode.com/users");
      // le pego a la URL me devuelve un json de usuarios
      const respuestaConvertida = await usuarios.json();
      // convierte el json de usuarios a una lista de objetos de usuarios
      setArchivoUsuarios(respuestaConvertida)
      // seteamos/guardamos en el estado la lista de objetos
    console.log(respuestaConvertida);
  }      

  traerUsuarios()
},[])    
  return (

    <>
      <h1>Lista-de-usuarios</h1>
      { //implementar map de usuarios   
        /*archivoUsuarios.map((usuario, index) => (

        ))*/
      }
    </>
  );
}
export default App;

