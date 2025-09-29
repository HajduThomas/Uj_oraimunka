import {BrowserRouter, Routes, Route,Link} from "react-router-dom";
import Home from "./Home";
function App() {

  return (
    <>
    <nav>
      <Link to="/">Home</Link>
      <Link to="/theme">Home</Link>
      <Link to="/about">Home</Link>
    </nav>
    <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/" element={<Theme/>}></Route>
    </Routes>
    </>
  )
}

export default App
