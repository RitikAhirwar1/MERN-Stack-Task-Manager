
import './App.css'
import { ToastContainer, toast } from 'react-toastify';
import Navbar from './Components/Navbar'
import Hero from './Pages/Hero'
import Footer from './Components/Footer'
import AllRoutes from './Components/AllRoutes';
import Table from './Components/Table';
import Home from './Components/Form';

function App() {
 

  return (
    <>
     <ToastContainer/>
     <Navbar/>
     {/* <Hero/> */}
    
     
     <AllRoutes/>
     <Footer/>

    </>
  )
}

export default App
