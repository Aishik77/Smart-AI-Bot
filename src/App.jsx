
import './App.css'
import Home from "./pages/Home";
import Sidebar from "./Sidebar";
import Separation from "./Separation";


function App() {


  return (
    //need to move it in div and use flex otherwise so Sidebar will just stack below or above Home instead of showing as a left panel.
    <div className="app-layout">
     
      <Sidebar>
      </Sidebar>
      <Separation></Separation>
      <Home></Home>
      
    </div>
  )
}

export default App
