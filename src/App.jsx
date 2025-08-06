
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home.jsx'
import Pastes from './components/Pastes.jsx'
import PasteView from './components/PasteView.jsx'
import './App.css'

const router = createBrowserRouter(
  [
    {
      path: '/',
      element:
      <div>
          <Navbar />
          <Home />
      </div>
    },
    {
      path: '/pastes',
      element:
      <div>
        <Navbar />
        <Pastes />
      </div>
    },
    {
      path: '/pastes/:id',
      element:
      <div>
        <Navbar />
        <PasteView />
      </div>
    },
  ]
);

function App() {
 

  return (
   <div>
   <RouterProvider router ={router}/>
   </div>
  )
}

export default App
