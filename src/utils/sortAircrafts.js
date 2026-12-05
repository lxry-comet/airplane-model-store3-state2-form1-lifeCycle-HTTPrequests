//! Початкове сортування на ім'я (за полем name.brief)

export function aircraftsSort(array) {
	//? array = aircrafts

	//! Приклад початкового сортування за роком створення (за полем info.year)
	array.sort((a, b) => a.name.brief.localeCompare(b.name.brief))

	//! Сортування, в якому моделі, яких немає в наявності знаходяться в кінці списку
	console.log('++++++++++++++++++++++++++++++++++++++++++++++++++++')

	//! 1) відокремити "білих"(є в наявночті) від "чорних" (немає в наявності),
	//! 2) Білі скласти на початку, а чорні в кінець

	const white = array.filter(array => array.model.actualImages)
	const black = array.filter(array => !array.model.actualImages)
	console.log('white', white)
	console.log('black', black)

	const aircraftsNew = [...white, ...black]
	array.length = 0
	array.push(...aircraftsNew)
	console.log('array', array)
	return array
}
