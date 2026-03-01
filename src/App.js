import React, { useState } from "react";

function App() {
  const [carrito, setCarrito] = useState([]);

  const productos = [
    { id: 1, nombre: "Cuaderno", precio: 50 },
    { id: 2, nombre: "Lápiz", precio: 10 },
    { id: 3, nombre: "Mochila", precio: 400 }
  ];

  const agregarAlCarrito = (producto) => {
    setCarrito([...carrito, producto]);
  };

  const total = carrito.reduce((sum, item) => sum + item.precio, 0);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Papelería Lápiz Creativo</h1>

      <h2>Catálogo de Productos</h2>
      {productos.map((producto) => (
        <div key={producto.id} style={{ marginBottom: "10px" }}>
          <p>
            {producto.nombre} - ${producto.precio}
          </p>
          <button onClick={() => agregarAlCarrito(producto)}>
            Agregar al carrito
          </button>
        </div>
      ))}

      <hr />

      <h2>Carrito</h2>
      {carrito.length === 0 ? (
        <p>No hay productos en el carrito.</p>
      ) : (
        <div>
          {carrito.map((item, index) => (
            <p key={index}>
              {item.nombre} - ${item.precio}
            </p>
          ))}
          <h3>Total: ${total}</h3>
        </div>
      )}

      <hr />

      <h2>Formulario de Pedido</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert("Pedido enviado correctamente");
        }}
      >
        <input
          type="text"
          placeholder="Nombre"
          required
          style={{ display: "block", marginBottom: "10px" }}
        />
        <input
          type="email"
          placeholder="Correo"
          required
          style={{ display: "block", marginBottom: "10px" }}
        />
        <button type="submit">Enviar Pedido</button>
      </form>
    </div>
  );
}

export default App;