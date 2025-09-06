import { useState } from 'react'
import { movieSearch } from '../../services/movieService'
import SearchBar from '../SearchBar/SearchBar'
import styles from './App.module.css'
import type { Movie } from '../../types/movie'
import toast, { Toaster } from 'react-hot-toast'

const App = () => {
    const [movies, setMovies] = useState<Movie[]>([]);

    const handleSubmit = async (submitValue: string) => {
        setMovies([]);
        try {
            const newMovies = await movieSearch(submitValue);
            if (newMovies.length === 0) {
                toast.error("No movies found for your request.")
                return
            }
            setMovies(newMovies);
        } catch (err) {
            toast.error("Error.. Try again");
        } 
    }
    
   
    


    return (<div className={styles.app}>
        <Toaster />
        <SearchBar onSubmit={handleSubmit}/>
    </div>)
}

export default App