import React from 'react'

export const ComponenteDos = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>

      <h2>Aplicaciones de la IA</h2>

      <p>
        La inteligencia artificial se utiliza en diferentes áreas de la vida cotidiana.
      </p>

      {/* ASISTENTES */}
      <h3>Asistentes virtuales</h3>
      <p>
        Los asistentes virtuales como Alexa o Google Assistant ayudan a las personas a realizar tareas mediante comandos de voz.
      </p>
      <iframe 
        width="400" 
        height="250"
        src="https://www.youtube.com/embed/VQaoRnDjZMw"
        title="Asistentes virtuales"
      ></iframe>

      {/* RECONOCIMIENTO */}
      <h3>Reconocimiento facial</h3>
      <p>
        Permite identificar personas mediante sus rasgos faciales, utilizado en seguridad y desbloqueo de dispositivos.
      </p>
      <iframe 
        width="400" 
        height="250"
        src="https://www.youtube.com/embed/mwTaISbA87A"
        title="Reconocimiento facial"
      ></iframe>

      {/* AUTONOMOS */}
      <h3>Vehículos autónomos</h3>
      <p>
        Son autos que pueden conducirse solos utilizando inteligencia artificial y sensores avanzados.
      </p>
      <iframe 
        width="400" 
        height="250"
        src="https://www.youtube.com/embed/tlThdr3O5Qo"
        title="Vehículos autónomos"
      ></iframe>

    </div>
  )
}