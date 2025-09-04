function getPokemon() {
  let name = document.getElementById("pokemonName").value.toLowerCase();

  fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("Pokémon not found");
      }
      return response.json();
    })
    .then(data => {
      document.getElementById("name").textContent = data.name;
      document.getElementById("image").src = data.sprites.front_default;
    })
    .catch(error => {
      document.getElementById("name").textContent = "Not found!";
      document.getElementById("image").src = "";
    });
}
