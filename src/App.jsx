import React from 'react'
// import Header from './Component/header'
// import CareerPathForm from './Component/CareerPathForm'
// import CareerSuggestions from './Component/CareerSuggestions'
// import PathVisualization from './Component/PathVisualization'
import CareerContainer from './Component/CareerContainer'
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';


function App() {
  return (
    <div>
     <CareerContainer />
     <ToastContainer />
    </div>
  )
}

export default App