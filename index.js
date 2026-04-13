const input = document.getElementById("inputPokemon");
const btn = document.getElementById("btnBuscar");
const card = document.getElementById("card");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

// buscar al hacer click
btn.addEventListener("click", buscarPokemon);

// buscar con Enter
input.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    buscarPokemon();
  }
});

async function buscarPokemon() {
  const nombre = input.value.toLowerCase().trim();

  // validación
  if (nombre === "") {
    mostrarError("Escribí un Pokémon");
    return;
  }

  limpiar();
  loading.classList.remove("hidden");

  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);

    if (!res.ok) {
      throw new Error("No existe ese Pokémon");
    }

    const data = await res.json();
    mostrarPokemon(data);

  } catch (err) {
    mostrarError(err.message);
  } finally {
    loading.classList.add("hidden");
  }
}

function mostrarPokemon(pokemon) {
  const tipos = pokemon.types
    .map(t => t.type.name)
    .join(", ");

  card.innerHTML = `
    <div class="card">
      <h2>${pokemon.name}</h2>
      <img src="${pokemon.sprites.front_default}">
      <p><strong>Tipo:</strong> ${tipos}</p>
      <p><strong>Peso:</strong> ${pokemon.weight}</p>
      <p><strong>Altura:</strong> ${pokemon.height}</p>
    </div>
  `;
}

function mostrarError(msg) {
  error.textContent = msg;
  error.classList.remove("hidden");
}

function limpiar() {
  error.classList.add("hidden");
  card.innerHTML = "";
}