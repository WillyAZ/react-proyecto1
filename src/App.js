import logo from './logo.svg';
import './App.css';
import { Componente1 } from './componentes/Componente1';
import { ComponenteDos } from './componentes/ComponenteDos';
import { Contador } from './componentes/Contador';
import Slider from "./componentes/Slider";
import Animacion from "./componentes/Animacion";
import FadeSlider from "./componentes/FadeSlider";
import SliderCompleto from "./componentes/SliderCompleto";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>Mi primer proyecto en React</p>
        <Componente1 />
        <hr />
        <ComponenteDos />
        <hr />
<Contador />
<Slider />
<Animacion />
<hr />
<FadeSlider />
<hr />
<SliderCompleto />
      </header>
    </div>
  );
}

export default App;