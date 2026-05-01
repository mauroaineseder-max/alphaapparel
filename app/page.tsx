"use client";
import { useState } from "react";

export default function Home() {
  const [carrito, setCarrito] = useState<any[]>([]);

  const productos = [
    {
      nombre: "Remera Speed Line",
      precio: 25000,
      img: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba4"
    },
    {
      nombre: "Buzo Pit Stop",
      precio: 45000,
      img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
    },
    {
      nombre: "Gorra Racing",
      precio: 18000,
      img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad"
    }
  ];

  const agregar = (p: any) => setCarrito([...carrito, p]);
  const total = carrito.reduce((acc, item) => acc + item.precio, 0);

  return (
    <main className="main">

      {/* NAVBAR */}
      <header className="navbar">
        <h1 className="logo">ALPHA APPAREL</h1>

        <nav className="nav">
          <span>Inicio</span>
          <span>Tienda</span>
          <span>Colección</span>
          <span>Contacto</span>
        </nav>

        <div className="cart">🛒 {carrito.length}</div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="overlay" />

        <div className="heroContent">
          <h1 className="title">VIVÍ LA PASIÓN.</h1>
          <h1 className="title red">VESTÍ LA VELOCIDAD.</h1>

          <button className="cta">VER COLECCIÓN</button>
        </div>
      </section>

      {/* PRODUCTOS */}
      <section className="products">
        {productos.map((p, i) => (
          <div key={i} className="card">
            <img src={p.img} className="img" />

            <div className="cardBody">
              <h3>{p.nombre}</h3>
              <p className="price">$ {p.precio}</p>

              <button onClick={() => agregar(p)} className="btn">
                AGREGAR
              </button>
            </div>
          </div>
        ))}
      </section>

      {/* CARRITO */}
      {carrito.length > 0 && (
        <div className="cartBox">
          <h3>Carrito</h3>

          {carrito.map((item, i) => (
            <p key={i}>{item.nombre}</p>
          ))}

          <p className="total">Total: ${total}</p>

          <button
            className="pay"
            onClick={async () => {
              const res = await fetch("/api/checkout", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ items: carrito }),
              });

              const data = await res.json();

              if (data.init_point) {
                window.location.href = data.init_point;
              } else {
                alert("Error al crear el pago");
              }
            }}
          >
            PAGAR CON MP
          </button>
        </div>
      )}

      {/* ESTILOS */}
      <style jsx>{`

        .main {
          background: #000;
          color: white;
          min-height: 100vh;
          font-family: Arial;
        }

        /* NAVBAR */
        .navbar {
          display: flex;
          justify-content: space-between;
          padding: 20px 40px;
          border-bottom: 1px solid #222;
        }

        .logo {
          color: red;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .nav span {
          margin: 0 15px;
          color: #aaa;
          cursor: pointer;
          transition: 0.3s;
        }

        .nav span:hover {
          color: red;
        }

        /* HERO */
        .hero {
          height: 80vh;
          background-image: url("https://images.unsplash.com/photo-1619767886558-efdc259cde1a");
          background-size: cover;
          display: flex;
          align-items: center;
          padding: 0 60px;
          position: relative;
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, black, transparent);
        }

        .heroContent {
          position: relative;
          z-index: 2;
          animation: fadeUp 1s ease;
        }

        .title {
          font-size: 60px;
          font-weight: 900;
        }

        .red {
          color: red;
        }

        .cta {
          margin-top: 20px;
          padding: 15px 30px;
          background: red;
          border: none;
          color: white;
          cursor: pointer;
          transition: 0.3s;
        }

        .cta:hover {
          transform: scale(1.05);
          box-shadow: 0 0 20px red;
        }

        /* PRODUCTOS */
        .products {
          display: flex;
          gap: 20px;
          padding: 40px;
          flex-wrap: wrap;
        }

        .card {
          width: 260px;
          background: #111;
          border-radius: 12px;
          overflow: hidden;
          transition: 0.3s;
        }

        .card:hover {
          transform: translateY(-10px) scale(1.03);
          box-shadow: 0 0 20px rgba(255,0,0,0.5);
        }

        .img {
          width: 100%;
          height: 250px;
          object-fit: cover;
        }

        .cardBody {
          padding: 15px;
        }

        .price {
          color: #aaa;
        }

        .btn {
          width: 100%;
          padding: 10px;
          background: red;
          border: none;
          color: white;
          cursor: pointer;
          transition: 0.3s;
        }

        .btn:hover {
          background: #ff1a1a;
          box-shadow: 0 0 10px red;
        }

        /* CARRITO */
        .cartBox {
          position: fixed;
          bottom: 20px;
          right: 20px;
          background: #111;
          padding: 20px;
          border-radius: 10px;
          width: 250px;
          animation: fadeUp 0.5s ease;
        }

        .total {
          margin-top: 10px;
          font-weight: bold;
        }

        .pay {
          margin-top: 10px;
          width: 100%;
          padding: 10px;
          background: red;
          border: none;
          color: white;
          cursor: pointer;
        }

        /* ANIMACIONES */
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

      `}</style>

    </main>
  );
}