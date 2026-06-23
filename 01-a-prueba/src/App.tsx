import Navbar from "./components/Navbar";

function App() {
  const menuItems = [
    { label: "Inicio", href: "/" },
    { label: "Productos", href: "/productos" },
    { label: "Servicios", href: "/servicios" },
    { label: "Contacto", href: "/contacto" },
  ];

  return (
    <>
      <Navbar logo="Mi Empresa" items={menuItems} />
      <main>
        <h1>Bienvenido</h1>
      </main>
    </>
  );
}

export default App;