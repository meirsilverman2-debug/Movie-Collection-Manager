import rl from "readline-sync";
import { readJsonFile, writeJsonFile } from "./services/file.service.js";
import { ShowAllMovies, showByID } from "./services/movie.service.js";


async function showMenu(){

    let choice;
do {
    console.log(
`==============================
Movie Collection Manager

==============================
1. Show all movies
2. Show by id
3 Create new movie
4. Delete movie
5. Update rate
6 Search by name
7. Sort by genre
8. Show statistics
9. Exit`
);
choice = rl.question("Please enter a choice: ");

if (choice === "1"){
    await ShowAllMovies();
} else {
    if (choice === "2") {
        const movieID =  rl.questionInt("Please enter a movie ID right here: ")
        await showByID(movieID);
    };
};

} while (choice !== "Exit");

}

showMenu()

// writeJsonFile([
// {
// "id": 1,
// "title": "Inception",
// "genre": "Sci-Fi",
// "year": 2010,
// "rating": 8.8
// }
// ])

// for testing

// readJsonFile().then((data =>
//     console.log(data))
// )
// .catch((e => console.error(e)))



