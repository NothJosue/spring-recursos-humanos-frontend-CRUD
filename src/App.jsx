import axios from "axios";


function App() {
    const url = 'http://localhost:8080/rh-app/empleados';

    function peticionGet() {
        /*fetch(url)
            .then(response => response.json())
            .then(data=>console.log(data))
            .catch(error => console.log(error));*/
        /* axios.get(url)
             .then(function (response) {
                 console.log(response.data);
             });*/
    }

    /*async function getUser() {
        try {
            const response = await axios.get(url);
            console.log(response);
        } catch (error) {
            console.error(error);
        }
    }*/
    //peticionGet();
    //getUser();
    return (
        <div className="card" style={{width: "12.5rem"}}>
            <div className="card-body">
                <CardBody title={"holograph"}/>
            </div>
        </div>
    );
}

function CardBody(props) {
    const {title} = props;
    return (
        <>
            <h5 className="card-title" id="pepino">
                Card {title}
            </h5>
            <p className="card-text dad">

            </p>
            <a href="#" className="btn btn-primary">
                Go somewhere
            </a>
        </>
    );
}

export default App;
