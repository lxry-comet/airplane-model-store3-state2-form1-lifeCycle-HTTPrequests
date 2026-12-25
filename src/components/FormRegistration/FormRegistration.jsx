import { Component } from 'react'


// https://www.npmjs.com/package/react-toasti
// https://fkhadra.github.io/react-toastify/introduction/
import { toast } from 'react-toastify'; //! 02.Підлючення/виклик бібліотеки react-toastify

import { fetchUsersAircrafts, fetchPokemon } from '@/services'
import {generatesRandomNumber} from "@/utils/generatesRandomNumber"
import css from './FormRegistration.module.css'

const INITIAL_STATE = {
	userName: '',
	userEmail: '',
	userPassword: '',
	userExperience: '',
	userAge: '',
	userLicence: false
}

export class FormRegistration extends Component {
	state = { ...INITIAL_STATE }

	//! Скидання state в початкове значення INITIAL_STATE
	reset = () => {
		this.setState({ ...INITIAL_STATE })
	}
	loadData = async (fetchData) => {
		try{
			return await fetchData()
		}catch (error) {
			console.log("❌", error);
			this.setState({
				error,
			});
		}
	}

	handleSubmit = async(event) => {
		event.preventDefault()
		const {
			userName,
			userEmail,
			userPassword,
			userExperience,
			userAge
		} = this.state
		const {
			// users,
			onClose
		} = this.props
		//! Створення перевірки на відповідність емейлу до імені користувача який написаний в інпуті і в стейті
		//! userEmail === this.props.users.userEmail
		// console.log("🌐users: ", this.props.users[0].userEmail)
		
		// const users =  JSON.parse(localStorage.getItem("users"))
		const users = await this.loadData(fetchUsersAircrafts) //? відповідь на запит з JSON-SERVER
		console.log("🌐users: ", users)
		const isEmaiNotlUniqueArr = users.filter(item => item.userEmail === userEmail);
		console.log("🔸⚡🔸isEmaiNotlUniqueArr: ", isEmaiNotlUniqueArr); 
		const isEmaiNotlUnique = isEmaiNotlUniqueArr.length;
		console.log("📩Email не унікальний?:", !!isEmaiNotlUnique);
		if (isEmaiNotlUnique){
			alert(`❗️Користувач з E-mail: ${userEmail} вже існує`);
      console.log(`❗️Користувач з E-mail: ${userEmail} вже існує`);
			return;
		}
		
		//? Створюємо значення додаткових властивостей userAvatar і userNickName
		const randomNumber = generatesRandomNumber(1, 1025);
		console.log("randomNumber:", randomNumber)
		const pokemon = await this.loadData(() => fetchPokemon(randomNumber))

		console.log("pokemon", pokemon)

		const userNickName = pokemon.name;
		console.log("Pokemon Name: ", userNickName)

		const userAvatar = pokemon.sprites.other['official-artwork'].front_default;
		console.log("Pokemon avatar: ", userAvatar)

		this.props.onSubmit({
		 	userName,
			userEmail,
			userPassword,
			userExperience,
			userAge,
			userNickName,
			userAvatar,
			indicesSelectedModels: [],
		}) //! Тут відбувається виклик функції з AppComplexForm submitForm({ ...this.state })
		// form.reset();
		this.reset() //! очищуємо поля всіх інпутів
		// onClose()
	}

	handleChange = event => {
		//! Деструктуризуємо:
		const { name, value } = event.currentTarget
		console.log('name:', name)

		console.log('value:', value)

		//! Використовуємо властивості об'єкта, що обчислюються
		//! Зберігаємо значення інпутів в state
		this.setState({
			[name]: value
		})
	}
	handleChangeCheckbox = event => {
		const { checked } = event.currentTarget
		console.log('checked: ', checked)
		this.setState({
			userLicence: checked
		})
	}
	render() {
		const { userName, userEmail, userPassword, userExperience, userAge, userLicence } = this.state
		const {onClose} = this.props
		console.log('______________________________________________')
		console.log('🛅 Значення userName:', userName)
		console.log('🛅 Значення userEmail:', userEmail)
		console.log('🛅 Значення userPassword:', userPassword)
		console.log('🛅 Значення userExperience: ', userExperience)
		console.log('🛅 Значення userAge: ', userAge)
		console.log('🛅 Значення userLicence: ', userLicence)

		console.log('______________________________________________')

		return (
			<form className={css.formRegistration} onSubmit={this.handleSubmit}>
				<label className={css.labelFormRegistration} htmlFor='userName'>
					Ім'я
				</label>
				<input
					className={css.inputFormRegistration}
					type='text'
					id='userName'
					name='userName'
					value={userName}
					placeholder="Ім'я"
					onChange={this.handleChange}
					required
				/>

				<label className={css.labelFormRegistration} htmlFor='userEmail'>
					Логін:
				</label>
				<input
					className={css.inputFormRegistration}
					type='email'
					id='userEmail'
					name='userEmail'
					value={userEmail}
					placeholder='Email'
					onChange={this.handleChange}
					required
				/>

				<label className={css.labelFormRegistration} htmlFor='userPassword'>
					Пароль:
				</label>
				<input
					className={css.inputFormRegistration}
					type='password'
					id='userPassword'
					name='userPassword'
					value={userPassword}
					placeholder='Пароль'
					onChange={this.handleChange}
					required
				/>
				{/*//! + 4.4.5.Радіокнопки */}
				<label>
					Учень
					<input
						type='radio'
						name='userExperience'
						value='junior'
						checked={userExperience === 'junior'}
						onChange={this.handleChange}
					/>
				</label>

				<label>
					Майстер
					<input
						type='radio'
						name='userExperience'
						value='middle'
						checked={userExperience === 'middle'}
						onChange={this.handleChange}
					/>
				</label>

				<label>
					Гуру
					<input
						type='radio'
						name='userExperience'
						value='senior'
						checked={userExperience === 'senior'}
						onChange={this.handleChange}
					/>
				</label>

				{/*//! + 4.4.7.Селект */}
				<label>
					Ваш вік
					<select
						name='userAge'
						value={userAge}
						onChange={this.handleChange}
					>
						<option value=''>...</option>
						<option value='18-25'>18-25</option>
						<option value='26-35'>26-35</option>
						<option value='36+'>36+</option>
					</select>
				</label>
				{/*//! + 4.4.6.Чекбокс */}
				<label>
					Згоден з умовами
					<input
						type="checkbox"
						name="userLicence"
						checked={userLicence}
						onChange={this.handleChangeCheckbox}
					/>
				</label>
{/*//! Кнопки Submit та Cancel */}
      <div className={css.buttonBoxFormRegistration}>

				<button
					className={`${css.buttonFormRegistration} ${css.registrationButton}`}
					type='submit'
					disabled={!userLicence} //! блокування кнопки чекбоксом
				>
					Login
				</button>
				<button
					className={`${css.buttonFormRegistration} ${css.cancelButton}`}
					type='button'
					onClick={onClose}
				>
					Cancel
				</button>
				</div>
			</form>
		)
	}
}
