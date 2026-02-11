const films = [
    {
        id: "287947",
        title: "Shazam!",
        poster: "https://image.tmdb.org/t/p/w500/xnopI5Xtky18MPhK40cZAGAOVeV.jpg",
        overview: "A boy is given the ability to become an adult superhero in times of need with a single magic word.",
        release_date: 1553299200,
        genres: ["Action", "Comedy", "Fantasy"],
    },
    {
        id: "299534",
        title: "Avengers: Endgame",
        poster: "https://image.tmdb.org/t/p/w500/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg",
        overview: "After the devastating events of Avengers: Infinity War, the universe is in ruins...",
        release_date: 1556067600,
        genres: ["Adventure", "Science Fiction", "Action"],
    },
    {
        id: "324857",
        title: "Spider-Man: Into the Spider-Verse",
        poster: "https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg",
        overview: "Miles Morales is juggling his life between being a high school student and being a spider-man.",
        release_date: 1544140800,
        genres: ["Action", "Adventure", "Animation"],
    },
     {
    id: "27205",
    title: "Inception",
    poster: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg",
    overview: "A thief who steals corporate secrets through dream-sharing technology is given an inverse task.",
    release_date: 1279257600,
    genres: ["Action", "Science Fiction", "Adventure"],
},
{
    id: "155",
    title: "The Dark Knight",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    overview: "Batman raises the stakes in his war on crime.",
    release_date: 1216080000,
    genres: ["Action", "Crime", "Drama"],
},
{
    id: "603",
    title: "The Matrix",
    poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    overview: "A hacker learns about the true nature of reality.",
    release_date: 922752000,
    genres: ["Action", "Science Fiction"],
},
{
    id: "157336",
    title: "Interstellar",
    poster: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
    overview: "A group of explorers travel through a wormhole in space.",
    release_date: 1415145600,
    genres: ["Adventure", "Drama", "Science Fiction"],
},
{
    id: "299536",
    title: "Avengers: Infinity War",
    poster: "https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
    overview: "The Avengers and their allies must stop Thanos.",
    release_date: 1524700800,
    genres: ["Action", "Adventure", "Science Fiction"],
},
{
    id: "634649",
    title: "Spider-Man: No Way Home",
    poster: "https://image.tmdb.org/t/p/w500/uJYYizSuA9Y3DCs0qS4qWvHfZg4.jpg",
    overview: "Spider-Man seeks help from Doctor Strange.",
    release_date: 1639526400,
    genres: ["Action", "Adventure", "Science Fiction"],
},
{
    id: "475557",
    title: "Joker",
    poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    overview: "A failed comedian descends into madness.",
    release_date: 1569888000,
    genres: ["Crime", "Drama", "Thriller"],
},
{
    id: "24428",
    title: "The Avengers",
    poster: "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
    overview: "Earth's mightiest heroes must come together.",
    release_date: 1335830400,
    genres: ["Action", "Adventure", "Science Fiction"],
},
{
    id: "284052",
    title: "Doctor Strange",
    poster: "https://image.tmdb.org/t/p/w500/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg",
    overview: "A neurosurgeon discovers the world of magic.",
    release_date: 1477958400,
    genres: ["Action", "Adventure", "Fantasy"],
},
{
    id: "497698",
    title: "Black Widow",
    poster: "https://image.tmdb.org/t/p/w500/qAZ0pzat24kLdO3o8ejmbLxyOac.jpg",
    overview: "Natasha Romanoff confronts her past.",
    release_date: 1625097600,
    genres: ["Action", "Adventure", "Science Fiction"],
},
{
    id: "429617",
    title: "Spider-Man: Far From Home",
    poster: "https://image.tmdb.org/t/p/w500/4q2NNj4S5dG2RLF9CpXsej7yXl.jpg",
    overview: "Peter Parker goes on a school trip to Europe.",
    release_date: 1561939200,
    genres: ["Action", "Adventure", "Science Fiction"],
},
{
    id: "181808",
    title: "Star Wars: The Last Jedi",
    poster: "https://image.tmdb.org/t/p/w500/kOVEVeg59E0wsnXmF9nrh6OmWII.jpg",
    overview: "The Resistance fights the First Order.",
    release_date: 1513296000,
    genres: ["Adventure", "Science Fiction", "Fantasy"],
},
{
    id: "671",
    title: "Harry Potter and the Philosopher's Stone",
    poster: "https://image.tmdb.org/t/p/w500/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg",
    overview: "A young boy discovers he is a wizard.",
    release_date: 1005868800,
    genres: ["Adventure", "Fantasy"],
},
{
    id: "98",
    title: "Gladiator",
    poster: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
    overview: "A former Roman General seeks revenge.",
    release_date: 959904000,
    genres: ["Action", "Drama", "Adventure"],
},
{
    id: "76341",
    title: "Mad Max: Fury Road",
    poster: "https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg",
    overview: "In a post-apocalyptic wasteland, Max teams up with Furiosa.",
    release_date: 1430352000,
    genres: ["Action", "Adventure", "Science Fiction"],
},
 {
    id: "118340",
    title: "Guardians of the Galaxy",
    poster: "https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg",
    overview: "A group of intergalactic criminals must pull together.",
    release_date: 1406678400,
    genres: ["Action", "Adventure", "Science Fiction"],
},
{
    id: "68721",
    title: "Iron Man 3",
    poster: "https://image.tmdb.org/t/p/w500/qhPtAc1TKbMPqNvcdXSOn9Bn7hZ.jpg",
    overview: "Tony Stark faces a powerful enemy.",
    release_date: 1367280000,
    genres: ["Action", "Adventure", "Science Fiction"],
},
{
    id: "1726",
    title: "Iron Man",
    poster: "https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg",
    overview: "A billionaire builds a high-tech suit of armor.",
    release_date: 1209600000,
    genres: ["Action", "Science Fiction"],
},
{
    id: "68726",
    title: "Pacific Rim",
    poster: "https://image.tmdb.org/t/p/w500/8tkm8w9Iu0M8x5n8zVZ6X0zGZQz.jpg",
    overview: "Humans pilot giant robots to fight monsters.",
    release_date: 1373846400,
    genres: ["Action", "Science Fiction"],
},
{
    id: "351286",
    title: "Jurassic World",
    poster: "https://image.tmdb.org/t/p/w500/rhr4y79GpxQF9IsfJItRXVaoGs4.jpg",
    overview: "A new dinosaur theme park faces disaster.",
    release_date: 1434067200,
    genres: ["Action", "Adventure", "Science Fiction"],
},
{
    id: "140607",
    title: "Star Wars: The Force Awakens",
    poster: "https://image.tmdb.org/t/p/w500/wqnLdwVXoBjKibFRR5U3y0aDUhs.jpg",
    overview: "A new generation rises against the dark side.",
    release_date: 1450396800,
    genres: ["Adventure", "Science Fiction", "Fantasy"],
},
{
    id: "244786",
    title: "Whiplash",
    poster: "https://image.tmdb.org/t/p/w500/lIv1QinFqz4dlp5U4lQ6HaiskOZ.jpg",
    overview: "A young drummer pushed to his limits.",
    release_date: 1412899200,
    genres: ["Drama", "Music"],
},
{
    id: "372058",
    title: "Your Name",
    poster: "https://image.tmdb.org/t/p/w500/q719jXXEzOoYaps6babgKnONONX.jpg",
    overview: "Two strangers find themselves mysteriously linked.",
    release_date: 1472688000,
    genres: ["Animation", "Drama", "Fantasy"],
},
{
    id: "157336",
    title: "The Wolf of Wall Street",
    poster: "https://image.tmdb.org/t/p/w500/pWHf4khOloNVfCxscsXFj3jj6gP.jpg",
    overview: "The rise and fall of a stockbroker.",
    release_date: 1387843200,
    genres: ["Crime", "Drama"],
},
{
    id: "299537",
    title: "Captain Marvel",
    poster: "https://image.tmdb.org/t/p/w500/AtsgWhDnHTq68L0lLsUrCnM7TjG.jpg",
    overview: "Carol Danvers becomes one of the universe's most powerful heroes.",
    release_date: 1551830400,
    genres: ["Action", "Science Fiction"],
},

];

const container = document.getElementById('filmsContainer');
const searchInput = document.getElementById('search');
const notFound = document.getElementById('notFound');
const countLabel = document.getElementById('count');

function displayFilms(data) {
    container.innerHTML = "";
    
    if (data.length === 0) {
        notFound.classList.remove('hidden');
    } else {
        notFound.classList.add('hidden');
    }

    countLabel.innerText = `Найдено: ${data.length}`;

    data.forEach(film => {
        const year = new Date(film.release_date * 1000).getFullYear();
        
        const html = `
            <div class="film">
                <img src="${film.poster}" alt="${film.title}" loading="lazy">
                <div class="film-info">
                    <h4>${film.title}</h4>
                    <span>${year}</span>
                    <p style="font-size: 10px; color: #666; margin: 5px 0 0;">${film.genres.join(', ')}</p>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', html);
    });
}

searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase().trim();
    
    const filtered = films.filter(f => {
        return f.title.toLowerCase().includes(term) || 
               f.genres.some(g => g.toLowerCase().includes(term));
    });
    
    displayFilms(filtered);
});

displayFilms(films);
