// console.log(
//   "%c 6.1.Основи HTTP-запитів у React",
//   "color: white; background-color: #D33F49",
// );

// https://pokeapi.co/
// https://pokeapi.co/api/v2/pokemon

import React, { Component } from "react"
import css from "./AppHTTPRequestAdvanced.module.css"

import { PokemonForm } from '@/components/Pokemon/PokemonForm.jsx'
import {PokemonInfoAndErrors} from '@/components/PokemonInfo/PokemonInfoAndErrors.jsx'
import {PokemonInfoAndErrorsStateMachine1} from '@/components/PokemonInfo/PokemonInfoAndErrorsStateMachine1.jsx'
import {PokemonInfoAndErrorsStateMachine21} from '@/components/PokemonInfo/PokemonInfoAndErrorsStateMachine21.jsx'
import {PokemonInfoAndErrorsStateMachine22} from '@/components/PokemonInfo/PokemonInfoAndErrorsStateMachine22.jsx'

import { ToastContainer } from 'react-toastify'; //! 01.Підлючення бібліотеки react-toastify
// https://www.npmjs.com/package/react-toasti
// https://fkhadra.github.io/react-toastify/introduction/

import {PokemonInfo} from "@/components/PokemonInfo/PokemonInfo.jsx"

export class AppHTTPRequestAdvanced extends Component {
	state = {
		pokemonName: "",
	}
	submitForm = (pokemonName) => {
		console.log("🐷🐷🐷pokemonName", pokemonName)
		this.setState({
			pokemonName: pokemonName,
		})
	}

	render() {

		const {
			pokemonName,
		} = this.state


		console.log("----------------------------------------------")
		console.log("✅🐷 Ім'я покемона:", pokemonName)
		console.log("----------------------------------------------")


		return (
			<>
				<div className={css.mainContainer} >

					{/* //! Форма для отримання ім'я покемона */}
					<PokemonForm onSubmit={this.submitForm} />

					{/* //! HTTP-запит + Розмітка */}
					{/* <PokemonInfo pokemonName={pokemonName}/> */}

					{/* //! HTTP-запит + Розмітка + Обробка помилок */}
          {/* <PokemonInfoAndErrors pokemonName={pokemonName} /> */}
          
					{/* <PokemonInfoAndErrorsStateMachine1 pokemonName={pokemonName} /> */}
					
{/* //! HTTP-запит + Розмітка + Обробка помилок + State Machine (чистий код) */}
					{/* <PokemonInfoAndErrorsStateMachine21 pokemonName={pokemonName} /> */}
					<PokemonInfoAndErrorsStateMachine22 pokemonName={pokemonName} />


					{/* //! 01.Підлючення бібліотеки react-toastify */}
          <ToastContainer 
						position="top-left"
						autoClose={3000}
						hideProgressBar={false}
						newestOnTop={false}
						closeOnClick={false}
						rtl={false}
						pauseOnFocusLoss
						draggable
						pauseOnHover
						theme="dark"
					/>
				</div>
			</>
		)
	}
}
