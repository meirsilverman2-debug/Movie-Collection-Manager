import { readJsonFile } from "./file.service.js";


// 1. Show all movies

export async function ShowAllMovies() {
    try {
        const movies = await readJsonFile();
        for (let i = 0; i < movies.length; i++) {
            console.log(`${i + 1}. ${movies[i].title}`);
        }
    } catch (e) {
        console.error(e.message);
    };
};

// 2. Show by id

export async function showByID(movieID) {
    try {
        const movies = await readJsonFile();

        const movie = movies.find((movie =>  movie.id === movieID ));
        console.log(movie);
    } catch (e) {
        console.error(e.message);
    };
};

// 3. Create new movie

export async function generateID(){
    let id = 0;
    return function
}


export async function createNewMovie(title, genre, year, rating){
    const movie = {
        t
    }
}