import css from "./PokemonInfo.module.css"
import errorImage from "./error-cat.jpg"
export function PokemonInfoViewError({msgErr}) {
	return (
		// <h2 className={css.pokemonInfoTitleError}>{msgErr}</h2>

		<div role="alert">
      <img
        className={css.pokemonInfoErrorImage}
        src={errorImage}
        alt="sadcat"
      />
      <h2 className={css.pokemonInfoTitleError}>{msgErr}</h2>
    </div>

	)
}
