import { ImSpinner } from 'react-icons/im';

import css from "./PokemonInfo.module.css"
import {PokemonInfoViewData} from './PokemonInfoViewData'
import pendingImage from './pending.jpg'

export function PokemonInfoViewPending({pokemonName}) {
//! Для React-skeleton
  const pokemonSkeleton = {
    name: pokemonName,
    sprites: {
      other: {
        'official-artwork': {
          front_default: pendingImage,
        },
      },
    },
    //! Додатковий список властивостей покемона
    // stats: [],
    stats: [
      {
        stat: { name: "hp" },
        base_stat: "⏳"
      },
      {
        stat: { name: "attack" },
        base_stat: "⏳"
      },
      {
        stat: { name: "defense" },
        base_stat: "⏳"
      },
      {
        stat: { name: "special-attack" },
        base_stat: "⏳"
      },
      {
        stat: { name: "special-defense" },
        base_stat: "⏳"
      },
      {
        stat: { name: "speed" },
        base_stat: "⏳"
      }
    ],
  };

	return (
    <div>
      <h2><u><i>Ви ввели ім'я покемона</i></u>: <b>{pokemonName}</b></h2>
      <div className={css.spinnerBox}>
				<ImSpinner size="36" className={css.iconSpin} />
        <h2 className={css.pokemonInfoLoading}>Завантажуємо покемон...</h2>
      </div>
      {/* //! React-skeleton (шаблон) */}
      <PokemonInfoViewData pokemon={pokemonSkeleton} />
    </div>
  );
}
