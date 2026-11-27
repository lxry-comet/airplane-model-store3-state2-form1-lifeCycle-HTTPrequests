import css from "./PokemonInfo.module.css"
import errorImage from "./error-cat.jpg"

export function PokemonInfoViewData({pokemon}) {
  
  const src = pokemon?.sprites.other['official-artwork'].front_default

	return (
		// <h2 className={css.pokemonInfoTitleError}>{msgErr}</h2>

		<div>
      <p className={css.pokemonName}><u><i>Покемон</i></u>: <b>{pokemon.name}</b></p>
      <img src={src} alt={pokemon.name} />
    </div>

	)
}
