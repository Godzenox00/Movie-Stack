const API_KEY = "d8f069d8";

const movieGrid = document.getElementById("movieGrid");
const loader = document.getElementById("loader");

async function searchMovies(){

    const query =
        document.getElementById("searchInput").value;

    if(query.trim() === ""){
        return;
    }

    movieGrid.innerHTML = "";
    loader.style.display = "block";

    try{

        const response = await fetch(
            `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
        );

        const data = await response.json();

        loader.style.display = "none";

        if(data.Response === "False"){

            movieGrid.innerHTML = `
                <p>No movies found.</p>
            `;

            return;
        }

        data.Search.forEach(async(movie)=>{

            const detailsResponse = await fetch(
                `https://www.omdbapi.com/?apikey=${API_KEY}&i=${movie.imdbID}&plot=short`
            );

            const details = await detailsResponse.json();

            const card = document.createElement("div");

            card.classList.add("card");

            card.innerHTML = `

                <img
                    class="poster"
                    src="${
                        details.Poster !== "N/A"
                        ? details.Poster
                        : 'https://via.placeholder.com/300x450'
                    }"
                >

                <div class="card-content">

                    <h2>${details.Title}</h2>

                    <div class="meta">

                        <span>${details.Year}</span>

                        <span class="rating">
                            IMDb ${details.imdbRating}
                        </span>

                    </div>

                    <p class="plot">
                        ${details.Plot}
                    </p>

                </div>

            `;

            movieGrid.appendChild(card);

        });

    }catch(error){

        loader.style.display = "none";

        movieGrid.innerHTML = `
            <p>Something went wrong.</p>
        `;

        console.log(error);

    }

}

/* Enter key search */

document
.getElementById("searchInput")
.addEventListener("keypress", function(e){

    if(e.key === "Enter"){
        searchMovies();
    }

});
