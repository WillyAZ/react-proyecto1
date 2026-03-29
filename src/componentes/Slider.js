import { useState, useEffect } from "react";

const imagenes = [
  "https://mott.pe/noticias/wp-content/uploads/2022/11/Voz-de-Alexa-y-el-declive-de-la-industria-de-los-asistentes-virtuales-1280x720.jpg",
  "https://blog.truora.com/hubfs/reconocimiento%20facial.jpeg",
  "https://rentingfinders.com/wp-content/uploads/2020/11/piloto-automatico-interior-tesla.jpg"
];

const Slider = () => {
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndice((prev) => (prev + 1) % imagenes.length);
    }, 3000);

    return () => {
      clearInterval(intervalo);
    };
  }, []);

  const siguiente = () => {
    setIndice((prev) => (prev + 1) % imagenes.length);
  };

  const anterior = () => {
    setIndice((prev) => (prev - 1 + imagenes.length) % imagenes.length);
  };

  return (
    <div>
      <h2>Slider de imágenes</h2>

      <img
        src={imagenes[indice]}
        alt="slider"
        style={{ width: "600px", height: "450px", objectFit: "cover" }}
      />

      <br /><br />

      <button onClick={anterior}>Anterior</button>
      <button onClick={siguiente}>Siguiente</button>
    </div>
  );
};

export default Slider;