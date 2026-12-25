import React, { Component } from 'react'
import css from './RegistrationIdentification.module.css'
import defaultImage from './defaultPikachu.jpg'
 
export function RegistrationIdentification({
	activeUser,
	onSignOut,
	onClose,
}) {

	console.log('----------------------------------------------')
	console.log("activeUser:", activeUser)
	console.log("defaultImage: ",defaultImage)
	console.log('______________________________________________')

	return (
		<div className={css.boxRegistrationIdentification}>
			{activeUser
				?
				<h2 className={css.titleRegistrationIdentification}>Вітаю вас,&nbsp;
					<span className={css.titleUserRegistrationIdentification}>
						{activeUser.userName}
					</span>
					<span className={css.titleUserName}>
						&nbsp;{
							activeUser.userNickName 
							? `(${activeUser.userNickName})` 
							: ""}
					</span>
				</h2>
				:
				<h2 className={`${css.titleRegistrationIdentification} ${css.titleReminderRegistrationIdentification}`}>
					<i>Для здійснення покупок необхідно увійти до свого акаунту ⇒</i>
				</h2>
			}

			<div className={css.buttonBoxRegistrationIdentification}>
				{!activeUser &&
					<>
						<button
							className={`${css.buttonRegistrationIdentification} ${css.buttonRegistration}`}
							type='button'
							onClick={onClose}
						>
							Registration
						</button>

						<button
							className={`${css.buttonRegistrationIdentification} ${css.buttonLogin}`}
							type='button'
							onClick={onClose}
						>
							Login
						</button>
					</>
				}

				{activeUser &&
					<>
						<img
							// src={
							// 	activeUser.userAvatar 
							// 	? activeUser.userAvatar
							// 	: defaultImage
							// }
							src={activeUser.userAvatar ?? defaultImage}
							alt="userAvatar"
							style={{ width:80}}
						/>
						<button
							className={`${css.buttonRegistrationIdentification} ${css.buttonSignOut}`}
							type='button'
							onClick={onSignOut}
						>
							SignOut
						</button>
					</>
				}
			</div>
		</div>
	)
}
