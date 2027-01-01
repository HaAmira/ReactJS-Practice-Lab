import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './component/Navbar'

function App() {

  return (
    <div>
      <Navbar/>
      <Outlet />
    </div>
  )
}

export default App