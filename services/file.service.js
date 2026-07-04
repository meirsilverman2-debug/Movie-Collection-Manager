import fs from "fs";


// Writing to JSON (JSON.stingify(data))

export function writeJsonFile(content) {
    fs.writeFile("./data/movies.json", JSON.stringify(content), "utf-8", (e) => {
        if (e) return console.error(e.message);
        console.log("Success!");
    });
};

// Reading from JSON (JSON.parse(data))

export function readJsonFile() {
    return new Promise((resolve, rejecte) => {
        fs.readFile("./data/movies.json", "utf-8", (e, data) => {
            if (e) return rejecte(e)
            resolve(JSON.parse(data))
        });
    });
};






