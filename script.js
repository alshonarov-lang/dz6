const movies = [
    {
        title: "Breaking Bad",
        year: 2008,
        genre: "Crime",
        rating: 9.5,
        seasons: 5,
        duration: 47,
        finished: true,
        actors: ["Bryan Cranston", "Aaron Paul"],
        country: "USA",
    },
    {
        title: "Game of Thrones",
        year: 2011,
        genre: "Fantasy",
        rating: 9.2,
        seasons: 8,
        duration: 55,
        finished: true,
        actors: ["Emilia Clarke", "Kit Harington"],
        country: "USA",
    },
    {
        title: "Stranger Things",
        year: 2016,
        genre: "Sci-Fi",
        rating: 8.7,
        seasons: 4,
        duration: 50,
        finished: false,
        actors: ["Millie Bobby Brown", "Finn Wolfhard"],
        country: "USA",
    },
    {
        title: "The Sopranos",
        year: 1999,
        genre: "Crime",
        rating: 9.2,
        seasons: 6,
        duration: 55,
        finished: true,
        actors: ["James Gandolfini", "Edie Falco"],
        country: "USA",
    },
    {
        title: "Sherlock",
        year: 2010,
        genre: "Detective",
        rating: 9.1,
        seasons: 4,
        duration: 90,
        finished: true,
        actors: ["Benedict Cumberbatch", "Martin Freeman"],
        country: "UK",
    },
    {
        title: "Dark",
        year: 2017,
        genre: "Sci-Fi",
        rating: 8.8,
        seasons: 3,
        duration: 60,
        finished: true,
        actors: ["Louis Hofmann", "Lisa Vicari"],
        country: "Germany",
    },
    {
        title: "Friends",
        year: 1994,
        genre: "Comedy",
        rating: 8.9,
        seasons: 10,
        duration: 22,
        finished: true,
        actors: ["Jennifer Aniston", "Courteney Cox"],
        country: "USA",
    },
    {
        title: "The Office",
        year: 2005,
        genre: "Comedy",
        rating: 8.9,
        seasons: 9,
        duration: 22,
        finished: true,
        actors: ["Steve Carell", "John Krasinski"],
        country: "USA",
    },
    {
        title: "Money Heist",
        year: 2017,
        genre: "Crime",
        rating: 8.2,
        seasons: 5,
        duration: 45,
        finished: true,
        actors: ["Úrsula Corberó", "Álvaro Morte"],
        country: "Spain",
    },
    {
        title: "The Mandalorian",
        year: 2019,
        genre: "Sci-Fi",
        rating: 8.7,
        seasons: 3,
        duration: 40,
        finished: false,
        actors: ["Pedro Pascal"],
        country: "USA",
    },
];

movies.forEach((movie) => {
    console.log(movie.title, "- рейтинг:", movie.rating);
});
const formattedMovies = movies.map((movie) => {
    return `${movie.title} (${movie.year}) — ${movie.seasons} сезонов`;
});

console.log(formattedMovies);
let movieNotFinished = movies.filter((movie) => !movie.finished);
console.log(movieNotFinished);

const moreThanFiveSeasons = movies.find((movie) => movie.seasons > 5);
console.log(moreThanFiveSeasons);

const hasHighRating = movies.some((movie) => movie.rating > 9);
console.log(hasHighRating);

const allAfter2000 = movies.every((movie) => movie.year > 2000);
console.log(allAfter2000);

const totalRating = movies.reduce((sum, movie) => sum + movie.rating, 0);
const averageRating = totalRating / movies.length;
console.log(averageRating);

const sortedByRating = [...movies].sort((a, b) => b.rating - a.rating);
console.log(sortedByRating);
