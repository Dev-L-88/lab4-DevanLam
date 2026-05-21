// let offset = 0;
// const limit = 10;
// let isFetching = false;

// async function loadPokemon() {
//     if (isFetching) return;
//     isFetching = true;

//     try {
//         let response = await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`);
//         let jsonObj = await response.json();
//         let pokemonResults = jsonObj.results;

//         for (let pokemon of pokemonResults) {
//             let response2 = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon.name}`);
//             let jsonObj2 = await response2.json();

//             const imgUrl = jsonObj2.sprites.other['official-artwork'].front_default;
//             const name = jsonObj2.name;

//             appendPokemonCard(name, imgUrl);
//         }

//         offset += limit;
//     } catch (error) {
//         console.error("Error loading data:", error);
//     } finally {
//         isFetching = false;
//     }
// }

// function appendPokemonCard(name, imgUrl) {
//     const container = document.getElementById('pokemonList');
//     const cardHTML = `
//         <div class="card mx-auto mb-4" style="width: 475px;">
//             <img src="${imgUrl}" class="card-img-top" alt="${name}">
//             <div class="card-body" style="background-color:#f8f8f8;">
//                 <h3 class="card-title text-capitalize">${name}</h3>
//             </div>
//         </div>
//     `;
//     container.insertAdjacentHTML('beforeend', cardHTML);
// }

// document.addEventListener("DOMContentLoaded", () => {
//     document.getElementById('pokemonList').innerHTML = "";
//     loadPokemon();
// });

// document.addEventListener("scroll", function () {
//     let scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
//     let scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
//     let clientHeight = document.documentElement.clientHeight || window.innerHeight;
//     let scrollbuffer = 50;

//     if (scrollTop + clientHeight + scrollbuffer >= scrollHeight) {
//         loadPokemon();
//     }
// });

let offset = 0;
const limit = 10;
let isFetching = false;

// DOM Elements
const pokemonList = document.getElementById('pokemonList');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const spinnerWrapper = document.getElementById('spinnerWrapper');

async function loadPokemon() {
    if (isFetching) return;
    isFetching = true;
    
    spinnerWrapper.style.display = 'flex';

    try {
        let response = await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`);
        let jsonObj = await response.json();
        let pokemonResults = jsonObj.results;

        for (let pokemon of pokemonResults) {
            let response2 = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon.name}`);
            let jsonObj2 = await response2.json();

            const imgUrl = jsonObj2.sprites.other['official-artwork'].front_default;
            const name = jsonObj2.name;

            const hp = jsonObj2.stats.find(s => s.stat.name === 'hp').base_stat;
            const attack = jsonObj2.stats.find(s => s.stat.name === 'attack').base_stat;
            const defense = jsonObj2.stats.find(s => s.stat.name === 'defense').base_stat;

            appendPokemonCard(name, imgUrl, { hp, attack, defense });
        }

        offset += limit;
    } catch (error) {
        console.error("Error loading data:", error);
    } finally {
        // 2. Hide spinner execution finishes
        spinnerWrapper.style.display = 'none';
        isFetching = false;
    }
}

function appendPokemonCard(name, imgUrl, stats) {
    const cardHTML = `
        <div class="card" style="width: 320px;">
            <div class="image-container">
                <img src="${imgUrl}" class="card-img-top p-3" alt="${name}">
                <div class="hover-overlay">
                    <ul class="pokemon-stats">
                        <li>HP: ${stats.hp}</li>
                        <li>ATK: ${stats.attack}</li>
                        <li>DEF: ${stats.defense}</li>
                    </ul>
                </div>
            </div>
            <div class="card-body bg-white border-top text-center">
                <h4 class="card-title text-capitalize mb-0 fw-semibold">${name}</h4>
            </div>
        </div>
    `;
    pokemonList.insertAdjacentHTML('beforeend', cardHTML);
}

document.addEventListener("DOMContentLoaded", () => {
    pokemonList.innerHTML = "";
    loadPokemon();
    
    loadMoreBtn.addEventListener('click', loadPokemon);
});