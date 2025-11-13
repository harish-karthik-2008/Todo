// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import { Routes, Route, BrowserRouter } from "react-router-dom"
// import Home from './Pages/Home/Home.jsx'
// import Nav from './Components/Navbar/Nav.jsx'
// import History from './Pages/Histroy/History.jsx'
// import Ongoing from './Pages/Ongoing/Ongoing.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <BrowserRouter>
//       <Nav />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/history" element={<History />} />
//         <Route path="/ongoing" element={<Ongoing />} />
//       </Routes>
//     </BrowserRouter>
//   </StrictMode>
// )
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from './Components/Navbar/Nav.jsx';
import Home from './Pages/Home/Home.jsx';
import Ongoing from './Pages/Ongoing/Ongoing.jsx';
import History from './Pages/Histroy/History.jsx';

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ongoing" element={<Ongoing />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);


