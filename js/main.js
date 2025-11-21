// ###################################################################################################################

const rowBody = document.getElementById("rowBody");
const btns = document.querySelectorAll (".nav-link");

const detailsContainer = document.getElementById("details");
const cardsContainer = document.getElementById("cards");



async function getGames (category = 'mmorpg') {

const url = `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${category}`;
const options ={
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'c570f60235mshe21185258053943p182509jsneb70a385e11e',
		'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.json();
	console.log(result);
    display(result);

} catch (error) {
	console.error(error);
}

}

getGames();

// ##################################################################################################################

function display (array) {
    let box =''
      for (let i = 0; i < array.length; i++) {
        box += `  
                  <div class="col-md-4 mb-4">

<div class="card" onclick="getGameDetails ('${array[i].id}')">
  <img src="${array[i].thumbnail}" class="card-img-top" alt="...">
  <div class="card-body">
    <p>${array[i].title}</p>
    <p class="card-text">${array[i].short_description}</p>
     <a href="#" class="btn ">READ MORE</a>


  </div>
</div>


        </div>
        </div>
        `
      }
          rowBody.innerHTML = box

}
// ###############################################################################################################

btns.forEach(function (btn) {
  btn.addEventListener('click', function (e) {
    let category = btn.innerHTML.trim().toLowerCase();
    getGames(category);

    rowBody.scrollIntoView({ behavior: "smooth" });
  })


})

// #####################################################################################################################


async function getGameDetails (gameId) {
    cardsContainer.style.display = "none";
    detailsContainer.style.display = "block";

    const url = `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${gameId}`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': 'c570f60235mshe21185258053943p182509jsneb70a385e11e',
            'x-rapidapi-host': 'free-to-play-games-database.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        const gameDetails = await response.json();
        
        displayDetails(gameDetails);

    } catch (error) {
        console.error(error);
        goBack(); 
    }
}


function displayDetails(game) {
    document.getElementById("detailsImg").src = game.thumbnail;
    document.getElementById("detalsTitle").innerHTML = `<span class="title">Title:</span> ${game.title}`;
    document.getElementById("Category").innerHTML = `<span class="title">Category:</span> ${game.genre}`;
    document.getElementById("Platform").innerHTML = `<span class="title">Platform:</span> ${game.platform}`;
    document.getElementById("Status").innerHTML = `<span class="title">Status:</span> ${game.status}`;
    
    document.getElementById("detailsDesc").innerText = game.description; 
    document.getElementById("detailsLink").href = game.game_url;
}

function goBack() {
  document.getElementById("details").style.display = "none";
  document.getElementById("cards").style.display = "block";
}


// ##############################################################################################################################
