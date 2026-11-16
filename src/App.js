import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Elivates from './ontsapge/Elivates';
import Ontsutrntsiles from './ontsapge/Ontsutrntsiles';
import { Provider } from 'react-redux';
import { ontstsores } from './ontserduxes/ontstsores';
import Ontserigsters from './ontsapge/Ontserigsters';
import Ontsipcutres from './ontsapge/Ontsipcutres';
import Ontsolguots from './ontsapge/Ontsolguots';
import Ontsdeits from './ontsapge/Ontsdeits';

function App() {
  return (
    <div data-theme="dark">
      <Provider store={ontstsores}>
    <BrowserRouter >  
    <Routes>
      <Route path='/' element={<Elivates />} />
      <Route path='/ontsutrntsiles' element={<Ontsutrntsiles />} />
      <Route path='/ontserigsters/:ontsrpofs' element={<Ontserigsters />} />
      <Route path='/ontsipcutres/:ontsolgsuots' element={<Ontsipcutres />} />
      <Route path='/ontsolgsuots/:ontsolgsuots' element={<Ontsolguots />} />
      <Route path='/ontsdeits/:ontsolgsuots' element={<Ontsdeits />} />
    </Routes>
    </BrowserRouter>
    </Provider>
     </div>
  );
}

export default App;
