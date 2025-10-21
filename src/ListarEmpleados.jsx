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


    const eliminarEmpleado = async (id) =>{
        await axios.delete(`${urlBase}/${id}`)
        await cargarEmpleados();
    }
        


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
                                    <button className="btn btn-danger btn-sm" onClick={() =>{eliminarEmpleado(empleado.id)}}>Eliminar</button>
                                </div>
                            </td>
                        </tr>
                    ))
                }
                </tbody>
            </table>

        </>
    );
}

export default ListarEmpleados;