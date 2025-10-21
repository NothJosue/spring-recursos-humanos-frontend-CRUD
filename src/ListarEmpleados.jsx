import {useState, useEffect} from "react";
import axios from "axios";
import {Link} from "react-router-dom";

function ListarEmpleados() {

    const urlBase = "http://localhost:8080/rh-app/empleados"
    const [empleados, setEmpleados] = useState([]);
    useEffect(() => {
        cargarEmpleados();
    }, []);

    const cargarEmpleados = async () => {
        const resultado = await axios.get(urlBase);
        console.log(resultado.data);
        setEmpleados(resultado.data);
    }


    const [botonCambiar, setBotonCambiar] = useState("Primary");
    const [cambiarColor, setCambiarColor] = useState("btn btn-primary");
    const [cambiarTypeButton, setCambiarTypeButton] = useState(false);

    return (
        <>
            <table className="table table-striped-columns">
                <thead>
                <tr>
                    <th scope="col">Id</th>
                    <th scope="col">Empleado</th>
                    <th scope="col">Departamento</th>
                    <th scope="col">Sueldo</th>
                    <th></th>
                </tr>
                </thead>
                <tbody>
                {
                    empleados.map((empleado, indice) => (
                        <tr key={indice}>
                            <th scope="row">{empleado.id}</th>
                            <td>{empleado.nombre}</td>
                            <td>{empleado.departamento}</td>
                            <td>{empleado.sueldo}</td>
                            <td className="text-center">
                                <div>
                                    <Link to={`/editar/${empleado.id}`}
                                          className="btn btn-warning btn-sm me-3">Editar</Link>

                                </div>
                            </td>
                        </tr>
                    ))
                }
                </tbody>
            </table>

            <button type="button" disabled={cambiarTypeButton} className={cambiarColor}
                    onClick={() => {
                        setBotonCambiar("... cargando");
                        setCambiarColor("btn btn-secondary");
                        setCambiarTypeButton(true);
                    }}>{botonCambiar}</button>
        </>
    );
}

export default ListarEmpleados;