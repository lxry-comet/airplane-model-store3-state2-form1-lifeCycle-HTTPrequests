//! Перерендер компонентів відбувається у двох випадках:
//! 1.Коли до них приходять нові props ✅
//! 2.Коли змінюється state ✅

import axios from 'axios'

//* import '../../App.css'
import '@/App.css'

// import aircrafts from '@/json/aircrafts.json'
import { 
	fetchAircrafts, 
	fetchUsersAircrafts, 
	updateUserSelectedModels,
	updateUserInDatabase
} from '@/services'

import { aircraftsSort } from '@/utils'

import { Component } from 'react'

// import PlanesList from '../PlanesList/PlanesList.jsx'
import { Filter } from '@/components/Filter/Filter.jsx'
import PlanesList from '@/components/PlanesList/PlanesList.jsx'
// import Section from '../Section/Section.jsx'
import { RegistrationIdentification } from "@/components/RegistrationIdentification/RegistrationIdentification.jsx"
import { ScaleSelection } from '@/components/ScaleSelection/ScaleSelection.jsx'
import Section from '@/components/Section/Section.jsx'
import { Sorter } from '@/components/Sorter/Sorter.jsx'
import debounce from 'lodash.debounce'

import { ModalRegistrationIdentification } from '@/components/ModalRegistrationIdentification/ModalRegistrationIdentification.jsx'

import { FormChoiceRegistrationOrIdentification } from '@/components/FormChoiceRegistrationOrIdentification/FormChoiceRegistrationOrIdentification.jsx'
import { FormIdentification } from '@/components/FormIdentification/FormIdentification.jsx'
import { FormRegistration } from '@/components/FormRegistration/FormRegistration.jsx'
import { set } from 'date-fns'





//! Приклад початкового сортування на ім'я (за полем name.brief)
// const aircrafts2 = aircrafts //! Це не окрема копія, це копія за посиланям

// const aircrafts2 = [...aircrafts]; //! Це окрема копія
// aircrafts2.sort((a, b) => a.name.brief.localeCompare(b.name.brief))


// console.log('🎯aircrafts', aircrafts)
// console.log('🎯aircrafts2', aircrafts2)
//! Приклад початкового сортування за роком створення (за полем info.year)
// aircrafts2.sort((a, b) => a.info.year - b.info.year);

//! Сортування, в якому моделі, яких немає в наявності знаходяться в кінці списку
console.log('++++++++++++++++++++++++++++++++++++++++++++++++++++')

//! 1) відокремити "білих"(є в наявночті) від "чорних" (немає в наявності),
//! 2) Білі скласти на початку, а чорні в кінець

// const white = aircrafts.filter(aircraft => aircraft.model.actualImages)
// const black = aircrafts.filter(aircraft => !aircraft.model.actualImages)

// console.log('white', white)
// console.log('black', black)

// const aircraftsNew = [...white, ...black]
// console.log('⚡aircraftsNew', aircraftsNew)
// aircrafts.splice(0, aircrafts.length);
//? або
// aircrafts.length = 0
// aircrafts.push(...aircraftsNew)
// console.log('⚡aircrafts', aircrafts)

console.log('++++++++++++++++++++++++++++++++++++++++++++++++++++')


//* ***** План переходу с localStorage на HTTP-запити с json-server *****

//todo: [1] Підключення масиву об'єкті літаків з JSON-server
//? [1.0] Створити нову властивість state.aircrafts, в якій ми будемо тримати не змінний масив всіх aircrafts 
//? [1.1] Робимо запит на JSON-server в componentDidMount 
//? [1.2] Отримати результат запиту та записати його в state.aircraftsArray, state.aircraftsArrAfterFiltration, state.modelsSelectedScale, state.aircrafts
//? [1.3] Змінити початкові значення стейту:
//? * aircraftsArray:[], 
//? * aircraftsArrAfterFiltration:[], 
//? * modelsSelectedScale:[]
//? [1.4] Змінити логіки роботи scaleSelection (result)
//? [1.5] Змінити логіки роботи scaleSelection (result)

//todo: [2] Підключення users з JSON-server
//? [1] Замінюємо значення users на пустий масив.
//? [2] Створюємо запит в JSON-server usersAircrafts в componentDidMount з-за допомогою loadInitialData.


//! Cтворює Promise для імітації затримки HTTP-запитів, який стане fulfilled через (ms) мс
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export class App extends Component {
	// ! План створення кошику:
	// * [1] Отримати реакцію на кнопку "Додати до кошику" (onClick)
	// * [2] Стврити в стейті масив індексів обраних елементів
	// * [3] З-за допомогою реакції на кнопку наповнювати масив індексів обраних елементів
	// * [4] Створити масив обраних елементів згідно з масиву індексів
	//  [5] Створити кнопку КОШИК
	// ? [5.1] Стилізувати кнопку КОШИК згідно з дизайном
	// * [6] При натисканы на кнопку кошиу, відбувається рендер масиву обраних елементів

	state = {
		// aircraftsArray: aircrafts,
		aircrafts: [], //? початковий масив aircrafts з json-server
		aircraftsArray: [],   //? New
		aircraftTitle: 'Магазин моделей літаків та вертольотів',
		activeButton: 'allButton',
		bgColor: 'white',
		aircraftId: null, //! "id" обраного елемента
		indicesSelectedModels: [], //! масив індексів обраних моделей

		inputSearchValue: '', //! значення inputSearch
		radioButtonValue: 'brief', //! значення радіо-кнопки
		// aircraftsArrAfterFiltration: aircrafts, //! дубльоване значення aircraftsArr після фільтрації
		aircraftsArrAfterFiltration: [], //? New
		// modelsSelectedScale: aircrafts, //! масив моделей обраного масштабу
		modelsSelectedScale: [], //? New
		//! Властивості для кристувачів
		showModal: true, //! контроль відкриття/закриття модального вікна

		modelScale: "all",

		// users: JSON.parse(localStorage.getItem("users")) || [],
		users: [], //?New
		activeUser: null,
		// activeUserId: null, //! #️⃣🗣 індекс Активного (авторизованого) користувача
		activeUserId: JSON.parse(localStorage.getItem("activeUserId")) || null, //! #️⃣🗣 індекс Активного (авторизованого) користувача
		modalType: "",  //! 🧾 індикатор типу модального вікна
		error: null,
		loader: false
	}

	//? ❗️ Для componentDidMount:
	//? Вся логіка початкового завантаження знаходитьсяу окремому методі: loadInitialData
	//? Робимо два HTTP-запита на json-server: "http://localhost:3000/aircrafts" і "http://localhost:3000/usersAircrafts"
	loadInitialData = async () => {
		this.setState({ loader: true, showModal: false })
		try {
			const [aircrafts, users] = await Promise.all([
				fetchAircrafts(),
				fetchUsersAircrafts(),
			])
			const filtredAircrafts = aircraftsSort(aircrafts)
			console.log("⚡aircrafts⚡", filtredAircrafts)
			console.log("⚡users⚡", users)
			console.log("⚡activeUserId: ", this.state.activeUserId)

			const activeUser = users.find(user => user.id === this.state.activeUserId)
			console.log("{} activeUser: ", activeUser)

			console.log("⚡⚡users⚡⚡", users)
			//! Штучно затримуємо відображення результату на 2 секунди
			await delay(1000)

			this.setState({
				aircrafts: filtredAircrafts,
				aircraftsArray: filtredAircrafts,
				aircraftsArrAfterFiltration: filtredAircrafts,
				modelsSelectedScale: filtredAircrafts,
				activeUser: activeUser || null,
				showModal: !this.state.activeUserId,
				users,
				indicesSelectedModels: activeUser ? activeUser.indicesSelectedModels : [],
				loader: false
			})
		} catch (error) {
			console.log("❌", error)
			this.setState({
				error, //todo: var.2
			})
		}
	}
	// * 2 При першому завантажені якщо нічого не має  у властивість стейту, то створюємо пустий масив який записуємо у LocalStorage
	componentDidMount() {
		console.log('Спрацював componentDidMount')
		//*Ініціалізація indicesSelectedModels
		// const inicialIndicesSelectedModels = JSON.parse(localStorage.getItem('indicesSelectedModels'))
		// console.log("inicialIndicesSelectedModels: ",inicialIndicesSelectedModels)
		// if (inicialIndicesSelectedModels) {
		// 	this.setState({
		// 		indicesSelectedModels: inicialIndicesSelectedModels
		// 	})
		// }

		//* Ініціалізація users
		// const initialUsers = localStorage.getItem('users')
		// if (!initialUsers) {
		// 	localStorage.setItem('users', JSON.stringify([]))
		// }
		// const users = JSON.parse(initialUsers)
		// console.log("componentDidMount🗣_❗️users:", users)

		//! Шукаємо активного користувача
		// const activeUser =
		// 	users
		// 		?
		// 		users.find(user => user.isActive === true)
		// 		:
		// 		null
		// console.log("componentDidMount🗣_❗️❗️❗️Активний(авторизований) користувач:", activeUser)


		//! Беремо users, шукаємо індекс елемента в якому властивість isActive має значення true 
		// const activeUserId =
		// 	users
		// 		?
		// 		users.findIndex(user => user.isActive === true)
		// 		:
		// 		null

		// if (activeUser) {
		// 	this.setState({
		// 		activeUser,
		// 		// activeUserId,
		// 		showModal: false
		// 	})
		// }
		//! Робимо http запит для aircrafts
		// setTimeout(() => {
		// 		fetch("http://localhost:3000/aircrafts")
		// 			.then(res => res.json())
		// 			// .then(aircrafts => console.log("✈️✈️✈️ aircrafts:", aircrafts))
		// 			.then(aircrafts => this.setState({
		// 				aircrafts:aircrafts,
		// 				aircraftsArray:aircrafts, 
		// 				aircraftsArrAfterFiltration:aircrafts, 
		// 				modelsSelectedScale:aircrafts
		// 			}))
		// 			// .finally(() => this.setState({ loading: false })); //! індикатор завантаження (лоадер) = false
		// 	}, 2000)//! імітуємо час завантаження даних
		this.loadInitialData()
	}

	// * 3 При будь яких змінах властивості selectedButtonIdx, записуємо selectedButtonIdx у LocalStorage
//? ❗️ Для componentDidUpdate:
  //? Логіка запиту на http://localhost:3000/usersAircrafts/id для зміни indicesSelectedModels знаходитьсяу окремому методі
  // updateUserInDatabase = async () => {
  //   const { activeUser, indicesSelectedModels } = this.state;
  //   try {
  //     await updateUserSelectedModels(activeUser?.id, indicesSelectedModels);
  //     console.log("✅indicesSelectedModels успішно оновлено!:", indicesSelectedModels);
  //   } catch (error) {
  //     console.error("❌ Помилка оновлення користувача:", error);
  //   };
  // };
	
	componentDidUpdate(prevProps, prevState) {
		console.log('Спрацював componentDidUpdate')
		//todo: indicesSelectedModels
		if (this.state.activeUser && prevState.indicesSelectedModels !== this.state.indicesSelectedModels) {
			// console.log("✅🖍 Перезаписуємо localStorage 'indicesSelectedModels_componentDidUpdate")
			console.log('✅🖍 componentDidUpdate_Перезаписуємо indicesSelectedModels в "http://localhost:3000/usersAircrafts/userId"')
			// localStorage.setItem(
			// 	'indicesSelectedModels',
			// 	JSON.stringify(this.state.indicesSelectedModels)
			// )
			//? indicesSelectedModels
			// const { indicesSelectedModels } = this.state.indicesSelectedModels
			// try {
			// 	console.log("📕📕📕Робимо запит на: ", `http://localhost:3000/usersAircraftsTest/${this.state.activeUserId}`)
			// 	axios.patch(
			// 		`http://localhost:3000/usersAircraftsTest/${this.state.activeUserId}`,
			// 		{
			// 			indicesSelectedModels
			// 		});
			// } catch(error){
			// 	console.log('❌ Помилка запиcу indicesSelectedModels "http://localhost:3000/usersAircraftsTest":', error)
			// }
			// this.updateUserInDatabase()
			updateUserInDatabase(this.state.activeUser, this.state.indicesSelectedModels, updateUserSelectedModels); //? імпортуємо updateUserInDatabase з "@/services/aircraftsLoadData.js"
			//!============================= так не буде працювати оновлення state ========================
			// const activeUser = this.state.activeUser
			// activeUser.indicesSelectedModels = this.state.indicesSelectedModels 
			// this.state.activeUser = {user:1};
			//!============================= так не буде працювати оновлення state ========================


			// const activeUser = { ... this.state.activeUser, indicesSelectedModels: this.state.indicesSelectedModels }
			// console.log('📕 activeUser', this.state.activeUser)


			//! Відшукати індекс активного користувача

			//!============================= так не буде працювати оновлення state ========================
			// const users = this.state.users;
			// const indexActiveUser = this.state.users.findIndex(user => user.isActive === true);
			// console.log('📕📕 індекс активного користувача', indexActiveUser)
			// users[indexActiveUser].indicesSelectedModels =  this.state.indicesSelectedModels 
			//!============================= так не буде працювати оновлення state ========================
			// console.log("✅ prevState.users", prevState.users)

			// const users = prevState.users.map(
			// 	(user, index) =>
			// 		index === this.state.activeUserId
			// 			? activeUser
			// 			: user
			// )
			// console.log('📕📕📕 Змінені users', users)

			// this.setState({
			// 	users,
			// 	activeUser
			// })


		}

		//todo: users
		console.log("✅ prevState.users", prevState.users)
		console.log("✅ this.state.users", this.state.users)
		console.log("✅ prevState.users", prevState.activeUser)
		console.log("✅ this.state.users", this.state.activeUser)

		if (prevState.users !== this.state.users) {
			console.log("✅🖍✅🖍 Перезаписуємо localStorage 'users_componentDidUpdate")

			// localStorage.setItem("users", JSON.stringify(this.state.users))
		};
	}

	allFiltration = () => {
		console.log('all')

		this.setState({
			inputSearchValue: '',

			aircraftsArray: this.state.modelsSelectedScale,
			aircraftsArrAfterFiltration: this.state.modelsSelectedScale,
			aircraftTitle: 'Магазин моделей літаків та вертольотів',
			activeButton: 'allButton',
			bgColor: 'lightgreen',
			radioButtonValue: 'brief'
		})
		console.log('aircrafts', aircrafts)
	}
	planeFiltration = () => {
		console.log('planeFiltration')

		// const planesArray = this.state.aircrafts.filter(item => item.aircraftType === 'plane')
		const planesArray = this.state.modelsSelectedScale.filter(item => item.aircraftType === 'plane')

		console.log('planesArray', planesArray)

		this.setState({
			inputSearchValue: '',

			aircraftsArray: planesArray,
			aircraftsArrAfterFiltration: planesArray,

			aircraftTitle: 'Магазин моделей літаків',
			activeButton: 'planeButton',
			bgColor: 'lightgreen',
			radioButtonValue: 'brief'
		})
	}
	biplaneFiltration = () => {
		console.log('biplaneFiltration')

		const biplanesArray = this.state.modelsSelectedScale.filter(
			item => item.aircraftType === 'biplane'
		)

		console.log('biplanesArray', biplanesArray)

		this.setState({
			inputSearchValue: '',

			aircraftsArray: biplanesArray,
			aircraftsArrAfterFiltration: biplanesArray,

			aircraftTitle: 'Магазин моделей біпланів',
			activeButton: 'biplaneButton',
			bgColor: 'lightgreen',
			radioButtonValue: 'brief'
		})
	}
	helicopterFiltration = () => {
		console.log('helicopterFiltration')
		const helicopterArray = this.state.modelsSelectedScale.filter(
			item => item.aircraftType === 'helicopter'
		)

		console.log('helicopterArray', helicopterArray)

		this.setState({
			inputSearchValue: '',

			aircraftsArray: helicopterArray,
			aircraftsArrAfterFiltration: helicopterArray,

			aircraftTitle: 'Магазин моделей вертольотів',
			activeButton: 'helicopterButton',
			bgColor: 'lightgreen',
			radioButtonValue: 'brief'
		})
	}
	cartFiltration = () => {
		const selectedModels = this.state.indicesSelectedModels.flatMap(id =>
			this.state.aircrafts.filter(element => element.id === id)
		)

		//? Коли натиснута кнопка кошик, aircraftsArray треба замінити з aircrafts на selectedModels
		//? А коли вона не активна то в aircraftsArray кладемо значення яке вираховується кожною кнопкою фільтрів (окрім)

		console.log('Кошик')
		// console.log('Selected Models: ', selectedModels);
		//* Коли натиснута кнопка кошик, початковий масив для пошуку з інпутом є selectedModels
		this.setState({
			aircraftsArray: selectedModels,
			inputSearchValue: '',
			aircraftTitle: 'Кошик',
			activeButton: 'cartButton',
			bgColor: '#ff991c91',
			aircraftsArrAfterFiltration: this.state.indicesSelectedModels.flatMap(
				id => this.state.aircrafts.filter(element => element.id === id)
			),
			radioButtonValue: 'brief'
		})
	}
	getActiveId = id => {
		console.log("aircraftId", id)
		this.setState({
			aircraftId: id
		})

		if (this.state.indicesSelectedModels.includes(id)) {
			//! 1 Масив this.state.indicesSelectedModels
			//! 2 Індекс - id
			//! 3 З масиву this.state.indicesSelectedModels потрібно видалити елемент з 	індексом який дорівнює id
			//activeButtonid: id, //! це буде останній активний елемент.
			this.setState({
				indicesSelectedModels: this.state.indicesSelectedModels.filter(
					item => item !== id
				)
			})
		} else {
			//! 1 Масив this.state.indicesSelectedModels
			//! 2 Індекс - id
			//! 3 З масиву this.state.indicesSelectedModels потрібно додати елемент з індексом який дорівнює id

			//? Створюємо новий масив, у який копіюмо всі елементи зі старого масиву та додаємо до них новий елемент
			this.setState({
				// activeButtonid: id,
				indicesSelectedModels: this.state.indicesSelectedModels
					.concat(id)
					.sort((a, b) => a - b)
			})
		}
	}

	debouncedSearch = debounce(text => {
		console.log('⏰debounce_text', text)
		this.performSearch(text)
	}, 1500)
	handleChangeInputSearchValue = event => {
		const value = event.target.value
		console.log('0️⃣ value: ', value)
		//! _____________Логіка фільтрації___________

		//! Початкові данні: aircrafts та значення input value

		//! Потрібно: перебрати масив aircrafts та на кожній ітерації порівняти input value та властивістю name.brief кожного елементу масиву

		//! Якщо знайдений збіг, то цей елемент додається в окремий масив, який після закінчення ітерації aircrafts буде рендеритись замість PlanesList

		// ! Після оновлення інпуту використати aircraftsArrAfterFiltration

		//* Перерендер плейнлісту має відбутись тоді коли змінюється стан selectedModels. Для цього треба змінити indicesSelectedModels

		//? Фігуранти (вхідні данні) нашої задачі:
		//* aircraftsArrAfterFiltration
		//* item.name.brief, item.name.nickname, item.info.countries, item.info.year - залежить від значення стейту radioButtonValue

		//! radioButtonValue = 'brief' то беремо "item.name.brief"
		//! radioButtonValue = 'nickname' то беремо "item.name.nickname"
		//! radioButtonValue = 'countries' то беремо "item.info.countries"
		//! radioButtonValue = 'year' то беремо "item.info.year"

		//* Значення інпуту: value

		//! пошук за ім'ям
		// const findBrief = this.state.aircraftsArrAfterFiltration.filter(
		// 	item => item.name.brief.toLowerCase()
		// 	.startsWith(value.toLowerCase().trim())
		// );
		// //! пошук за призвищем
		// 	const findNickName = this.state.aircraftsArrAfterFiltration.filter(
		// 	item => item.name.nickname.toLowerCase()
		// 	.includes(value.toLowerCase().trim())
		// );
		// //! країна виробник
		// 	const findCountry = this.state.aircraftsArrAfterFiltration.filter(
		// 	item => item.info.countries.some(country => country.toLowerCase().startsWith(value.toLowerCase().trim()))
		// );
		// //! рік випуску
		// 	const findYear = this.state.aircraftsArrAfterFiltration.filter(
		// 	item => String(item.info.year).startsWith(value.trim())
		// );
		// // console.log("⚡searchInputList: ", searchInputList)

		// let result = []

		// switch (this.state.radioButtonValue) {
		// 	case 'brief':
		// 		result = findBrief
		// 		break
		// 	case 'nickname':
		// 		result = findNickName
		// 		break
		// 	case 'country':
		// 		result = findCountry
		// 		break
		// 	case 'year':
		// 		result = findYear
		// 		break
		// 	default:
		// 		result = ''
		// 		break
		// }
		//! _________________________________________

		// console.log("☺️result: ", result)
		this.setState({
			// aircraftsArray: result, 	//!Логіка фільтрації
			inputSearchValue: value
			// indicesSelectedModels:
		})
		this.debouncedSearch(value)
	}
	performSearch = textInput => {
		//! пошук за ім'ям
		const findBrief = this.state.aircraftsArrAfterFiltration.filter(item =>
			item.name.brief.toLowerCase().startsWith(textInput.toLowerCase().trim())
		)
		//! пошук за призвищем
		const findNickName = this.state.aircraftsArrAfterFiltration.filter(item =>
			item.name.nickname.toLowerCase().includes(textInput.toLowerCase().trim())
		)
		//! країна виробник
		const findCountry = this.state.aircraftsArrAfterFiltration.filter(item =>
			item.info.countries.some(country =>
				country.toLowerCase().startsWith(textInput.toLowerCase().trim())
			)
		)
		//! рік випуску
		const findYear = this.state.aircraftsArrAfterFiltration.filter(item =>
			String(item.info.year).startsWith(textInput.trim())
		)
		// console.log("⚡searchInputList: ", searchInputList)

		let result = []

		switch (this.state.radioButtonValue) {
			case 'brief':
				result = findBrief
				break
			case 'nickname':
				result = findNickName
				break
			case 'country':
				result = findCountry
				break
			case 'year':
				result = findYear
				break
			default:
				result = ''
				break
		}
		console.log('☺️result: ', result)
		this.setState({
			aircraftsArray: result,
			//! selectedModels: result ?
			//todo: Var [1]
			//? indicesSelectedModels:  result.map(item => item.id)

			//todo: Var [2]

		})
	}
	getRadioButtonValue = value => {
		this.setState({
			radioButtonValue: value,
			inputSearchValue: '',
			aircraftsArray: this.state.aircraftsArrAfterFiltration
		})
	}
	getModelsSelectedScale = (modelsScale, value) => {
		console.log("📗Масив моделей обраного масштабу :", modelsScale)
		console.log("🔸value🔸 :", value)
		// this.setState({
		// 	modelsSelectedScale: modelsScale,
		// 	aircraftsArray: modelsScale.filter(item => item.aircraftType === 'plane'),
		// 	aircraftsArrAfterFiltration: modelsScale.filter(item => item.aircraftType === 'plane')
		// })
		//! Аналізувати натиснуту кнопку фільтрів.  

		console.log("🌐 Кнопка фільтра: ", this.state.activeButton)
		//! В залежості від значення this.state.activeButton, створюємо 4 різних зеачення aircraftsArray Ta aircraftsArrayAfterFiltration

		let result = [] //? масив
		switch (this.state.activeButton) {
			case 'allButton':
				result = modelsScale
				break
			case 'planeButton':
				result = modelsScale.filter(item => item.aircraftType === 'plane')
				break
			case 'biplaneButton':
				result = modelsScale.filter(item => item.aircraftType === 'biplane')
				break
			case 'helicopterButton':
				result = modelsScale.filter(item => item.aircraftType === 'helicopter')
				break
			default:
				result = []
		}
		console.log('🔸result🔸', result)
		this.setState({
			modelsSelectedScale: modelsScale,
			aircraftsArray: result,
			aircraftsArrAfterFiltration: result,
			modelScale: value
		})
	}
	// escapeRegExp = str => {
	// 	return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
	// }

	// highlightTextProtection = (text, keyword) => {
	// 	if (!keyword) return text

	// 	const escapedKeyword = this.escapeRegExp(keyword)

	// 	const regex = new RegExp(`(${escapedKeyword})`, 'gi')

	// 	return text.split(regex).map((part, index) =>
	// 		part.toLowerCase() === keyword.toLowerCase() ? (
	// 			<span key={index} className={css.highlight}>
	// 				{part}
	// 			</span>
	// 		) : (
	// 			part
	// 		)
	// 	)
	// }

	//* Для того щоб функція getActiveId, впливала (перерендирила його) на компонент planesList треба, щоб змінилися пропси які безпосередньо впливать на рендер цього компоненту

	toggleModal = (event) => { //? з деструктурізацією
		console.log("🌀toggleModal:", event)
		const modalType = event ? event.currentTarget.textContent : undefined
		console.log("modalType:", modalType)
		// this.setState(({ showModal }) => ({
		// 	showModal: !showModal,
		// 	modalType
		// }))
		modalType === 'Registration' || modalType === 'Login'
			? this.setState(({ showModal }) => ({
				showModal: true,
				modalType
			}))
			: this.setState(({ showModal }) => ({
				showModal: !showModal,
				modalType
			}))
	};

	//! Приймаємо об'ект з даних користувача з форми Реєстрації
	submitForm = async (user) => {
		console.log("✅ SubmitForm: ", user)
		// const {inputLogin, inputPassword} = data;
		//? оновлюємо базу данних - localStorage поле users
		//* [1] Стягнути в змінну usersDb базу даних localStorage
		//* [2] Додаємо користувача user до usersDb і кладемо цей результат в нову змінну newUsers
		//* [3] Перезаписуємо поле users в LocalStorage новими данними з newUsers
		// const usersDb = JSON.parse(localStorage.getItem("users"))
		// console.log('usersDb: ', usersDb
		// const newUsers = [...usersDb, user]
		// localStorage.setItem("users", JSON.stringify(newUsers))
		//? Додати user в базу даних яка знахордиться на JSON-Server (usersAircraftsTest)
		try {
			await axios.post('http://localhost:3000/usersAircraftsTest', user)
			//? Завантажити свіжу базу даних usersAircraftsTest
			const respose = await axios.get('http://localhost:3000/usersAircraftsTest')

			console.log("Свіженькі юзери: ", respose.data)
			this.setState({
				// users: newUsers, 
				users: respose.data,
				modalType: 'Login',
			})
		} catch (error) {
			console.log('❌ Помилка запита users "http://localhost:3000/usersAircrafts":', error)
		};

		// this.setState((prevState) => {	
		// 	return {
		// 		users: [...prevState.users, user]
		// 	}
		// })
		this.initialState()
		this.windowSrollTo()

	}

	//! Вхід в обліковий запис
	accountLogin = (userEmail, users) => {
		console.log("🙆‍♂️Вхід в обліковий запис: ", userEmail)

		//! Необхідні дії:
		//* [1] - Отримати в змінну users масив користувачів в localStorage
		//* [2] - Серед масиву users треба знайти користувача за email який дорівнює userEmail.
		//* Цього користувача запишемо в змінну activeUser
		//* [3] - в масиві users відшукати активного користувача та замінити його властивість isActive: true 
		//* [4] - Знайти id(індекс) активного юзера 
		//* [5] - Треба передати інформацію про activeUsers до localStorage і state
		//* [6] - Додаємо в localStprage indecesSelectedModels з activeUser
		//? Знайти id авторизованого користувача
		//! [1]
		// const users = JSON.parse(localStorage.getItem("users"))
		// console.log("users ДО: ", users)
		//![2]
		const activeUser = users.find(user => user.userEmail === userEmail)
		console.log("activeUser: ", activeUser)
		//![3]
		// activeUser.isActive = true
		// console.log("users ПІСЛЯ: ", users)
		//![4]
		// const activeUserId = users.findIndex(user => user.userEmail === userEmail)
		const activeUserId = activeUser.id
		console.log("activeUserId: ", activeUserId)
		//![5]
		// localStorage.setItem("users", JSON.stringify(users))
		localStorage.setItem("activeUserId", JSON.stringify(activeUserId))
		//![6] - створюємо indicesSelectedModels з activeUser
		const indicesSelectedModels = activeUser.indicesSelectedModels
		this.setState({
			users,
			activeUser,
			activeUserId,
			indicesSelectedModels
		})
		//![7]
		// localStorage.setItem("indicesSelectedModels", JSON.stringify(indicesSelectedModels))
		this.initialState()
		this.windowSrollTo()
	}


	//! Завершення сеансу облікового запису

	signOut = () => {
		console.log("⬇️Sign Out")
		//* [1] - Отримати в змінну users масив користувачів в localStorage
		// const users = JSON.parse(localStorage.getItem("users"))
		//* [2] - Серед масиву users треба знайти користувача за isActive = true.
		// const activeUser = users.find(user => user.isActive === true)
		//* [3] - в масиві users змінити властивість активного користувача isActive: false
		// activeUser.isActive = false
		//* [4] - В localStorage перезаписати users
		// localStorage.setItem("users", JSON.stringify(users))
		//* [5] - В localStorage видалити властивість indecesSelectedModels
		// localStorage.removeItem("indicesSelectedModels") //! видаляємо масив індексів обраних моделей активного (авторизованого) користувача
		//* [6] - Змінити  властивості в state які і відповіають за роботу з users

		//? Прибрати активного user з Local Storage
		localStorage.removeItem("activeUserId")

		this.setState({
			// users,
			activeUser: null,
			activeUserId: null,
			indicesSelectedModels: [],
			showModal: true //✅
		})
		this.initialState()
		this.windowSrollTo()
	}
	//! скидання застосунку в початковий стан
	initialState = () => {
		this.setState({
			aircraftsArray: this.state.aircrafts,
			aircraftTitle: 'Магазин моделей літаків та вертольотів',
			activeButton: 'allButton',
			bgColor: 'white',
			inputSearchValue: '',
			radioButtonValue: 'brief',
			aircraftsArrAfterFiltration: this.state.aircrafts,
			modelsSelectedScale: this.state.aircrafts,
			modelScale: "all"
		})
	}


	//! Прокрутити сторінку вгору
	windowSrollTo = () => {
		window.scrollTo({
			top: 0,
			left: 0,
			behavior: "smooth",
		})
	};

	render() {
		//! [1] Блок диструктуризації props та state
		const {
			aircrafts,
			aircraftsArray, // aircrafts,
			aircraftTitle, // 'Магазин моделей літаків та вертольотів',
			activeButton, // 'allButton',
			bgColor, // 'white',
			aircraftId, // "id" обраного елемента
			indicesSelectedModels, // масив індексів обраних моделей
			inputSearchValue, // значення inputSearch
			aircraftsArrAfterFiltration,
			radioButtonValue,
			modelsSelectedScale,
			showModal,
			modelScale,
			users,
			activeUser,
			activeUserId,
			modalType,
			error,
			loader
		} = this.state

		//! [2] Блок обчислювальних дaних
		//* Кількість обраних моделей
		const numberOfSelectedModels = indicesSelectedModels.length

		//* логіка пошуку літаків згідно даних з інпуту
		// const searchInputList = this.state.aircrafts.filter(
		// 	item => item.name.brief.toLowerCase()
		// 	.startsWith(inputSearchValue.toLowerCase().trim())
		// );

		//! Кількість типів ЛА
		const totalTypes = aircraftsArray.length
		//! Загальна кількість моделей ЛА
		// 		const numberOfModelsArray =  aircraftsArray.map(item => Object.values(item.model.colorsPrice).filter(element => element > 0).length);

		// 		const numberOfModels = numberOfModelsArray.reduce((previousValue, number) => {
		//     return previousValue + number;
		// }, 0);
		const numberOfModels = aircraftsArray
			.map(
				item =>
					Object.values(item.model.colorsPrice).filter(element => element > 0)
						.length
			)
			.reduce((previousValue, number) => {
				return previousValue + number
			}, 0)

		//todo: Var [1]
		// * Обчислення масиву обраних моделей
		// const selectedModels = indicesSelectedModels.flatMap(id =>
		// 	this.state.aircrafts.filter(element => element.id === id)
		// )

		//todo: Var [2]
		// коли активна кнопка кошик, то selectedModels = result
		// інакше selectedModels = indicesSelectedModels.flatMap(id =>this.state.aircrafts.filter(element => element.id === id)
		const selectedModels =
			activeButton === 'cartButton'
				? aircraftsArray
				: indicesSelectedModels.flatMap(id => this.state.aircrafts.filter(element => element.id === id))

		const totalModels = selectedModels
			.map(
				item =>
					Object.values(item.model.colorsPrice).filter(element => element > 0)
						.length
			)
			.reduce((previousValue, number) => {
				return previousValue + number
			}, 0)

		//! [3] Блок консолей необхідних даних
		console.log("=========================================================")
		console.log('AircraftsArray: ', aircraftsArray)
		console.log('🆔 aircraftId State: ', aircraftId)
		console.log('Ⓜ️ Indices Selected Models: ', indicesSelectedModels)
		console.log('Selected Models: ', selectedModels)

		console.log('Кількість обраних моделей: ', numberOfSelectedModels)

		console.log('0️⃣Кількість типів ЛА: ', totalTypes)

		// console.log('Масив загальних кількостей моделей ЛА: ', numberOfModelsArray );
		console.log('Загальних кількостей моделей ЛА: ', numberOfModels)

		console.log('0️⃣Загальна кількість моделей в кошику: ', totalModels)
		console.log('Значення inputSearch: ', inputSearchValue)

		// console.log("⚡⚡⚡searchInputList: ", searchInputList)

		console.log(
			'🎯⚡✅aircraftsArrAfterFiltration: ',
			aircraftsArrAfterFiltration
		)

		console.log('radioButtonValue (✅Sort): ', radioButtonValue)

		console.log("🔸🔸🔸modelsSelectedScale: ", modelsSelectedScale)

		console.log("Початковий масштаб моделі в ScaleSelection:", modelScale)
		console.log("🌀 Контроль відкриття/закриття модального вікна:", showModal)

		console.log("👨‍👩‍👦‍👦 Масив з даними користувачів:", users)
		console.log("🗣 Активний (авторизований) користувач:", activeUser)
		console.log("#️⃣🗣 Індекс Активного(авторизованого) користувача", activeUserId)

		console.log("🧾 Індикатор типу модального вікна:", modalType)

		console.log("⚠️ Індикатор помилки:", error)

		console.log("⏳ Індикатор завантаження (лоадер):", loader)

		console.log("=========================================================")
		return (
			<>
				{/*//!  Модалка Реєстрації та Ідентифікації/Аутентифікації (Login) користувача */}

				{showModal && (
					<ModalRegistrationIdentification onClose={this.toggleModal}>
						{/*//!  Екран вибору Реєстрації або Ідентифікації/Аутентифікації (Login) користувача */}

						{!modalType &&
							<FormChoiceRegistrationOrIdentification
								onClose={this.toggleModal}
							/>
						}
						{/*//!  Форма Реєстрації користувача */}
						{modalType === "Registration" &&
							<FormRegistration
								onSubmit={this.submitForm}
								onClose={this.toggleModal}
							// users={users}
							/>
						}

						{/*//!  Форма Ідентифікації/Аутентифікації (Login) користувача */}

						{modalType === "Login" &&
							<FormIdentification
								onAccountLogin={this.accountLogin}
								onClose={this.toggleModal}
							// users={users}
							/>
						}
					</ModalRegistrationIdentification>

				)}

				{/*//!  Реєстрація та Ідентифікація/Аутентифікація (Login) користувача */}
				<RegistrationIdentification
					onClose={this.toggleModal} //! відкриття/закриття
					onSignOut={this.signOut}
					activeUser={activeUser}
				/>

				<ScaleSelection
					// aircrafts={aircrafts}
					aircrafts={aircrafts} //? New
					onGetModelsSelectedScale={this.getModelsSelectedScale}
					isCartButtonOn={activeButton}
					onInitialScale={modelScale}
				/>
				<Filter
					onAll={this.allFiltration}
					onPlanes={this.planeFiltration}
					onBiplanes={this.biplaneFiltration}
					onHelicopters={this.helicopterFiltration}
					buttonActive={activeButton}
					onCart={this.cartFiltration}
					numberOfSelectedModels={numberOfSelectedModels}
					isUserActive={activeUser}
				/>
				<Sorter
					inputSearch={inputSearchValue}
					onHandleChangeInputSearchValue={this.handleChangeInputSearchValue}
					onGetRadioButtonValue={this.getRadioButtonValue}
					radioButtonValueApp={radioButtonValue}
				/>

				<Section
					bgColor={this.state.bgColor}
					title={this.state.aircraftTitle}
					allTypes={totalTypes} //! кількість типів ЛА
					numberOfModels={numberOfModels} //! загальна кількість моделей ЛА
					numberOfSelectedModels={numberOfSelectedModels}
					totalModels={totalModels}
				>
					<PlanesList
						// items={this.state.aircraftsArray}

						// items={aircraftTitle === 'Кошик'
						// 	? selectedModels
						// 	: aircraftsArray
						// }

						// itemsCart={this.state.indicesSelectedModels.flatMap((id) => this.state.aircrafts.filter((element) => element.id === id))}

						// ! перевірити кількість обраних моделей в  numberOfSelectedModels, якщо він === 0 то title === "Кошик пустий" і ul не ренберемо, а якщо numberOfSelectedModels є хочаб 1 обрана модель то тоді title === "Кошик" і ul ренберемо

						items={
							aircraftTitle === 'Кошик'
								? selectedModels //! Чи можна так робити?
								: aircraftsArray
							// :searchInputList
						}
						numberOfSelectedModels={numberOfSelectedModels}
						aircraftTitle={aircraftTitle}
						itemsCart={selectedModels}
						indicesSelectedModels={indicesSelectedModels}
						onActiveId={this.getActiveId}
						// highlightTextProtection={this.highlightTextProtection}
						inputSearchValue={inputSearchValue}
						radioButtonValueApp={radioButtonValue}
						aircraftError={error}
						loader={loader}
					/>
				</Section>
			</>
		)
	}
}
