import { useState, useEffect } from 'react'


const initialMovies = [         //creo l'array di oggetti

    { title: 'Inception', genre: 'Fantascienza' },
    { title: 'Il Padrino', genre: 'Thriller' },
    { title: 'Titanic', genre: 'Romantico' },
    { title: 'Batman', genre: 'Azione' },
    { title: 'Interstellar', genre: 'Fantascienza' },
    { title: 'Pulp Fiction', genre: 'Thriller' },

];

function App() {

    const [movies, setMovies] = useState(initialMovies);                  //imposto come valore iniziale, l'array iniziale stesso
    const [filteredMovies, setFilteredMovies] = useState(initialMovies);          //anche quì imposto l'array iniziale stesso come valore iniziale dei film filtrati
    const [search, setSearch] = useState("");                               //creo uno useState anche per la barra di ricerca, che inizialmente sarà vuota


    useEffect(() => {

        const risultatoFiltro = movies.filter(movie => movie.title.toLocaleLowerCase().includes(search));           //creo una variabile a cui assegno la ricerca per filtri
        setFilteredMovies(risultatoFiltro);
    }, [search]);


    return (

        <div>

            <h1>Lista Film</h1>
            <h2>{search ? "ricerca in corso..." : "Tutti i Film"}</h2>
            
                <input placeholder="cerca" value={search} onChange={e => setSearch(e.target.value)} /> {/*quando il valore dell'input cambia, 
                                                                                                        prende il valore cambiato 
                                                                                                        e lo salva nel search*/}
           

            <ul>

                {filteredMovies.map((movie, i) => <li key={i}>{movie.title}</li>)} {/*crea un nuovo array che contiene soltanto i film filtrati*/}
            </ul>
        </div>

    )
}

export default App
