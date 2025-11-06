import './App.css';
import Header from './components/Header';
import Carusel from './components/Carusel';
import Category from './components/Category';
import Main from './components/Main';
import { BrowserRouter, Route, Routes } from 'react-router';
import Sell from './components/Sell';

function App() {
  
  return (
    <div className="App">
      
      <BrowserRouter>
        <Header/>
          <Routes>
            <Route path='/' element={<><Carusel/><Category/> <Main/></>} />
            <Route path='/sell' element={<Sell/>} />
            <Route path='*' element={<h1>404 - not found</h1>}/>
          </Routes>
      </BrowserRouter>

    </div>
  );
}

export default App;
