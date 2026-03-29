import { useState, useEffect } from "react";

const imagenes = [
  "https://mott.pe/noticias/wp-content/uploads/2022/11/Voz-de-Alexa-y-el-declive-de-la-industria-de-los-asistentes-virtuales-1280x720.jpg",
  "https://blog.truora.com/hubfs/reconocimiento%20facial.jpeg",
  "https://rentingfinders.com/wp-content/uploads/2020/11/piloto-automatico-interior-tesla.jpg"
];

const FadeSlider = () => {
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndice((prev) => (prev + 1) % imagenes.length);
    }, 3000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div>
      <h2>Slider con Desvanecimiento</h2>

      <div className="fade-slider">
        {imagenes.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`Imagen ${i + 1}`}
            className={i === indice ? "activa" : ""}
          />
        ))}
      </div>
    </div>
  );
};

export default FadeSlider;