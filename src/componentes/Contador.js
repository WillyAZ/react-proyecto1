import React, { useState } from 'react'

export const Contador = () => {

  const [contador, setContador] = useState(0)

  return (
    <div style={{ textAlign: 'center', marginTop: '40px' }}>

      <h1 style={{ fontSize: '60px' }}>
        Contador: {contador}
      </h1>

      <button 
        style={{ fontSize: '20px', padding: '10px 20px', margin: '10px' }}
        onClick={() => setContador(contador + 1)}
      >
        Incrementar
      </button>

      <br />

      <button 
        style={{ fontSize: '20px', padding: '10px 20px', margin: '10px' }}
        onClick={() => setContador(0)}
      >
        Resetear
      </button>

    </div>
  )
}