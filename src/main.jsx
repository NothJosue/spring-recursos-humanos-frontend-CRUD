import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./Navbar.jsx";
import ListarEmpleados from "./ListarEmpleados.jsx";
import Footer from "./Footer.jsx";
import { BrowserRouter, Routes, Route} from "react-router-dom";
import AgregarEmpleado from "./assets/AgregarEmpleado.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <Navbar/>
            <Routes>
                <Route exact path='/' element={<ListarEmpleados />} />
                <Route exact path='/agregar' element={<AgregarEmpleado />} />
            </Routes>
            <Footer/>
        </BrowserRouter>
    </StrictMode>
);
