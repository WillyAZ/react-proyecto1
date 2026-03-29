import { useState, useEffect } from "react";

const imagenes = [
  "https://mott.pe/noticias/wp-content/uploads/2022/11/Voz-de-Alexa-y-el-declive-de-la-industria-de-los-asistentes-virtuales-1280x720.jpg",
  "https://blog.truora.com/hubfs/reconocimiento%20facial.jpeg",
  "https://rentingfinders.com/wp-content/uploads/2020/11/piloto-automatico-interior-tesla.jpg"
];

const SliderCompleto = () => {
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndice((prev) => (prev + 1) % imagenes.length);
    }, 5000);

    return () => clearInterval(intervalo);
  }, []);

  const anterior = () => {
    setIndice((prev) => (prev - 1 + imagenes.length) % imagenes.length);
  };

  const siguiente = () => {
    setIndice((prev) => (prev + 1) % imagenes.length);
  };

  return (
    <div>
      <h2>Slider Completo</h2>

      <div className="slider-completo">
        {imagenes.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`Imagen ${i + 1}`}
            className={i === indice ? "activa" : ""}
          />
        ))}

        <button className="boton-slider anterior" onClick={anterior}>
          ‹
        </button>

        <button className="boton-slider siguiente" onClick={siguiente}>
          ›
        </button>
      </div>
    </div>
  );
};

export default SliderCompleto;