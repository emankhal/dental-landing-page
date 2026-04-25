import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './componant/Layout/Layout'
import Home from './componant/Home/Home'

function App() {
let router= createBrowserRouter([
  {path:"/",element:<Layout/>,children:[
    {index:true,element:<Home/>}
  ]
  }]
 )

  return (
    <>
    <RouterProvider router={router}/>
    </>
  )
}

export default App
