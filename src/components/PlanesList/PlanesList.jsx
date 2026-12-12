import PropTypes from 'prop-types'

import { ImSpinner } from 'react-icons/im'
import { ClipLoader, MoonLoader, RingLoader } from "react-spinners"
import { Oval, ThreeDots } from "react-loader-spinner"
import { Ring } from "ldrs/react"
import 'ldrs/react/Ring.css'

import Planes from '@/components/Planes/Planes.jsx'
import { getBgColor } from '@/utils'
import css from './PlanesList.module.css'

// ! При натисканні на кнопки фільтрації крім кошику, береться до обробки масив items <13>. При натисканні на кнопку кошик в нас береться до обробки масив itemsCart <13>

// ! ul не буде рендеритись якщо numberOfSelectedModels === 0 та aircraftTitle === 'Кошик'

function PlanesList({
	aircraftTitle,
	items,
	itemsCart,
	onActiveId,
	indicesSelectedModels,
	numberOfSelectedModels,
	searchInputList,
	highlightTextProtection,
	inputSearchValue,
	radioButtonValueApp,
	aircraftError,
	loader
}) {

	// ! Якщо ми не в кошику то <h2 className={css.invitation}>Нічого не знайдено... ☹️</h2> Якщо в кошику і не має товару то <h2 className={css.invitation}>Додайте товар до кошику... 😉</h2>
	if (loader) {
		return (
			<div className={css.container}>
				<h2 className={css.invitation}>⏳Завантажуємо...</h2>
				<Ring
					size={32}
					color="#51ff00"
					aria-label="Завантаження літаків"
				/>
			</div>

		)
	}
	if (!aircraftError) {
		return (
			<>
				{items.length
					?
					<ul className={css.list}>
						{items.map(item => (
							<li
								// className={getBgColor(item.info.year)}
								className={css[getBgColor(item.info.year)]}
								key={item.id}
							>
								<Planes
									aircraftId={item.id}
									bgCardTitle={item.aircraftType}
									urlMain={item.url.main}
									urlPromotional={item.url.promotional}
									urlActual={item.model.actualImages}
									urlActualFull={item.model.actualFullImages}
									nameBrief={item.name.brief}
									nameFull={item.name.full}
									modalColorPrice={item.model.colorsPrice}
									nickname={item.name.nickname}
									year={item.info.year}
									countries={item.info.countries}
									type={item.info.type}
									price={item.info.price}
									description={item.info.description}
									start={item.manufacturing.start}
									end={item.manufacturing.end}
									onActiveId={onActiveId}
									indicesSelectedModels={indicesSelectedModels}
									// highlightTextProtection={highlightTextProtection}
									inputSearchValue={inputSearchValue}
									radioButtonValuePlanesList={radioButtonValueApp}
								/>
							</li>
						))}
					</ul>
					:
					aircraftTitle === "Кошик"
						? <h2 className={css.invitation}>Додайте товар до кошику... 😉</h2>
						: <h2 className={css.invitation}>Нічого не знайдено... ☹️</h2>
				}
			</>
		)
	}

	if (aircraftError) {
		return (
			<h2 className={css.invitation}>{aircraftError.message}</h2>
		)
	}

}

PlanesList.propTypes = {
	items: PropTypes.arrayOf(
		PropTypes.shape({
			id: PropTypes.string.isRequired
		})
	)
}

export default PlanesList
