import { useState } from 'react';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import ProductCard from './ProductCard.jsx';
import Contador from './Contador.jsx';

const productos = [
  {
    nombre: "Diademas Inalambrico",
    descripcion: "Diademas Inalambrico, conexion Bluetooth",
    precio: "$89.900",
    imagen: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop"
  },
  {
    nombre: "Teclado Mecánico",
    descripcion: "Switches azules, retroiluminado RGB",
    precio: "$149.900",
    imagen: "https://compugamercol.com/wp-content/uploads/2024/06/TECLADO-REDRAGON-KUMARA-RAINBOW-1-Photoroom.png"
  },
  {
    nombre: "Monitor 24",
    descripcion: "Full HD, 75Hz, panel IPS",
    precio: "$899.900",
    imagen: "https://reset.net.co/wp-content/uploads/2021/06/Monitor_24_Samsung_Curvo_T35F_IPS_75Hz_2.webp"
  },
  {
    nombre: "Audífonos Bluetooth",
    descripcion: "Cancelación de ruido, 20h de batería",
    precio: "$89.900",
    imagen: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=300&fit=crop"
  }
];

function App() {
  const [busqueda, setBusqueda] = useState("");
  const productosFiltrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <main className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-10">
      <Navbar />

      <Contador />

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <input
          type="text"
          placeholder="Buscar producto..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="w-full max-w-md px-4 py-2 border-2 border-slate-200 rounded-lg"
        />
        <p className="text-sm text-texto-dim whitespace-nowrap">
          {productosFiltrados.length} producto(s) encontrado(s)
        </p>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {productosFiltrados.map((p) => (
          <ProductCard
            key={p.nombre}
            nombre={p.nombre}
            descripcion={p.descripcion}
            precio={p.precio}
            imagen={p.imagen}
          />
        ))}
      </section>

      {productosFiltrados.length === 0 && (
        <p className="text-center text-texto-dim py-10">
          No se encontraron productos con ese nombre.
        </p>
      )}

      <Footer />
    </main>
  );
}

export default App;
