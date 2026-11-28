{/* //! Loader-іконка */}
import { ImSpinner } from 'react-icons/im';

import { ClipLoader, MoonLoader, RingLoader } from "react-spinners";
import { Oval, ThreeDots } from "react-loader-spinner";

import { Ring } from "ldrs/react";
import 'ldrs/react/Ring.css'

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
				{/* //! Loader-іконка */}
				{/* <ImSpinner size="36" className={css.iconSpin} /> */}
				{/* //! Loader: бібліотека react-spinners */}
        <ClipLoader
          size={36}
          color="#09caff"
          aria-label="Завантаження покемона"
        />
        {/* <MoonLoader
          size={26}
          color="#ff5119"
          aria-label="Завантаження покемона"
        /> */}
        <RingLoader
          size={26}
          color="#51ff00"
          aria-label="Завантаження покемона"
        />
				{/* //! Loader: бібліотека react-loader-spinner */}
        <Oval
          height={36}
          width={36}
          color="#10ff0c"
          visible={true}
          ariaLabel="oval-loading"
          secondaryColor="#fc1f1f"
          strokeWidth={9}
          strokeWidthSecondary={5}
        />
        {/* <ThreeDots
          height="36"
          width="80"
          radius="9"
          color="#36d7b7"
          ariaLabel="three-dots-loading"
          visible={true}
        /> */}
{/* //! Loader: бібліотека ldrs */}
        <Ring
          size={36}
          speed={1.5}
          bgOpacity={0.25}
        />

        <h2 className={css.pokemonInfoLoading}>Завантажуємо покемон...</h2>
      </div>
      {/* //! React-skeleton (шаблон) */}
      <PokemonInfoViewData pokemon={pokemonSkeleton} />
    </div>
  );
}
