
import Navber from './Layout/Navber';
import { Route, Routes } from 'react-router-dom';
import Home from './Page/Home';
import About from './Page/About';
import Man from './Page/Man';
import Woman from './Page/Woman';
import Kids from './Page/Kids';
import Jawlary from './Page/Jewellery';
import Wedding from './Page/Wedding';
import SkinAndHair from './Page/SkinAndHair';
import AutumnSale from './Page/AutumnSale';
import Login from './User/Login';
import Register from './User/Register';

const App = () => {
  return (
    <div>
    <Navber/>

    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/man' element={<Man/>}/>
      <Route path='/woman' element={<Woman/>}/>
      <Route path='/kids' element={<Kids/>}/>
      <Route path='/Jewellery' element={<Jawlary/>}/>
      <Route path='/wedding' element={<Wedding/>}/>
      <Route path='/skin' element={<SkinAndHair/>}/>
      <Route path='/autumnsale' element={<AutumnSale/>}/>
       <Route path='/login' element={<Login/>}/>
       <Route path='/register' element={<Register/>}/>

    </Routes>
    </div>
  );
};

export default App;