
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CreateUser } from './pages/CreateUser';
import { Login } from './pages/Login';
import { CreateProfile } from './pages/CreateProfile';
import { CreateProduct } from './pages/CreateProduct';
import { Home } from './pages/Home';
import { All } from './pages/All';
import { ShowProfile } from './pages/ProductDetail';

function App() : React.JSX.Element{
  return(
    <BrowserRouter>

    <Routes>
    <Route path='/' element={<Home />}/>
    <Route path="/all" element={<All />}/>
    <Route path="/product/:id" element={<ShowProfile />} />
    <Route path='/create-user' element={<CreateUser />}/>
    <Route path='/login-user' element={<Login/>}/>
    <Route path='/create-profile'element={<CreateProfile />} />
    <Route path='/Create-product'element={<CreateProduct />}/>
    </Routes>

    
    </BrowserRouter>
  );

    
  
}

export default App;
