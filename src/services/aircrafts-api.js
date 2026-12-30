import axios from 'axios';

//? Константи для створення url:
// const BASE_URL_AIRCRAFTS = "http://localhost:3000/";
const BASE_URL_AIRCRAFTS = import.meta.env.VITE_API_BASE_URL_AIRCRAFTS;

const ENDPOINT_AIRCRAFTS_DB = "aircraftsDB"; //* незмінна DB (тільки для читання), для оновлення карток в початковий стан

const ENDPOINT_AIRCRAFTS = "aircrafts";
// const ENDPOINT_AIRCRAFTS = "aircrafts1"; //! ❌ викликає помилку 404

const ENDPOINT_USERS_AIRCRAFTS = "usersAircrafts";
// const ENDPOINT_USERS_AIRCRAFTS = "usersAircrafts1"; //! ❌ викликає помилку 404

const ENDPOINT_USERS_AIRCRAFTS_TEST = "usersAircraftsTest"; //todo: тестова DB для налаштування логіки запитів
// const ENDPOINT_USERS_AIRCRAFTS_TEST = "usersAircraftsTest1"; //! ❌ викликає помилку 404

//? Запит GET на "http://localhost:3000/aircrafts"
export async function fetchAircrafts() {
const url = `${BASE_URL_AIRCRAFTS}${ENDPOINT_AIRCRAFTS}`;
  try {
    const response = await axios.get(url); 
    console.log("🅰️xios==>✅response:", response);
    return response.data;
  } catch (error) {
    //! Помилка: Відсутня відповідь сервера
    if (!error.response) {
      console.log("🅰️xios==>❌error-GETaircrafts(Відсутня відповідь сервера):", error.response);
      throw new Error(`Відсутній зв'язок з сервером «aircrafts-DB»`);
    };
    //! Помилка: 404
    if (error.response?.status === 404) {
      console.log("🅰️xios==>❌error-GETaircrafts(404)", error);
      throw new Error(` Сервер не може знайти дані згідно з запитом: «${url}» ❓🙅‍♂️`);
    };
    //! Помилка: Інша помилка
    console.log("🅰️xios==>❌error-GETaircrafts(Інша помилка):", error);
    // console.log("🅰️🅰️xios==>❌error-GETaircrafts(Інша помилка)❌error.response:", error.response);
    // console.log("🅰️🅰️🅰️xios==>❌error-GETaircrafts(Інша помилка)❌error.response?.status:", error.response?.status);
    // console.log("🅰️🅰️🅰️xios==>❌error-GETaircrafts(Інша помилка)❌error.response?.data:", error.response?.data);
    throw error;
  };
};

//? Запит GET на "http://localhost:3000/usersAircrafts"
export async function fetchUsersAircrafts() {
const url = `${BASE_URL_AIRCRAFTS}${ENDPOINT_USERS_AIRCRAFTS_TEST}`;
  try {
    const response = await axios.get(url); 
    console.log("🅰️xios==>✅response:", response);
    return response.data;
  } catch (error) {
    //! Помилка: Відсутня відповідь сервера
    if (!error.response) {
      console.log("🅰️xios==>❌error-GETaircrafts(Відсутня відповідь сервера):", error.response);
      throw new Error(`Відсутній зв'язок з сервером «usersAircrafts-DB»`);
    };
    //! Помилка: 404
    if (error.response?.status === 404) {
      console.log("🅰️xios==>❌error-GETaircrafts(404)", error);
      throw new Error(` Сервер не може знайти дані згідно з запитом: «${url}» ❓🙅‍♂️`);
    };
    //! Помилка: Інша помилка
    console.log("🅰️xios==>❌error-GETaircrafts(Інша помилка):", error);
    // console.log("🅰️🅰️xios==>❌error-GETaircrafts(Інша помилка)❌error.response:", error.response);
    // console.log("🅰️🅰️🅰️xios==>❌error-GETaircrafts(Інша помилка)❌error.response?.status:", error.response?.status);
    // console.log("🅰️🅰️🅰️xios==>❌error-GETaircrafts(Інша помилка)❌error.response?.data:", error.response?.data);
    throw error;
  };
};
//? Запит PATCH на "http://localhost:3000/usersAircrafts/userId"
export async function updateUserSelectedModels(userId, indicesSelectedModels) {
  const url = `${BASE_URL_AIRCRAFTS}${ENDPOINT_USERS_AIRCRAFTS_TEST}/${userId}`; //todo: тестова DB для налаштування логіки запитів
  // const response = await axios.patch(url, { indicesSelectedModels });
  //   return response.data;
  try{
    const response = await axios.patch(url, { indicesSelectedModels });
    return response.data;
  }catch (error) {
    //! Помилка: Інша помилка
    console.log("🅰️xios==>❌error-PATCHusersAircrafts/userId(Інша помилка):", error);
    // console.log("🅰️🅰️xios==>❌error-PATCHusersAircrafts/userId(Інша помилка)❌error.response:", error.response);
    // console.log("🅰️🅰️🅰️xios==>❌error-PATCHusersAircrafts/userId(Інша помилка)❌error.response?.status:", error.response?.status);
    // console.log("🅰️🅰️🅰️xios==>❌error-PATCHusersAircrafts/userId/userId(Інша помилка)❌error.response?.data:", error.response?.data);
    throw error;
  };
}

//? Запит GET на "https://pokeapi.co/api/v2/pokemon/${name}"
export async function fetchPokemon(name) {
  // const name = 159
  try {
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name}`);
    console.log("🅰️xios==>✅response:", response);
    return response.data;
  } catch (error) {
    //! Помилка: 404
    if (error.response?.status === 404) {
      console.log("🅰️xios==>❌error-404", error);
      throw new Error(`Покемена з ім'ям «${name}» не існує`);
    };
    //! Помилка: 403
    if (error.response?.status === 403) {
      console.log("🅰️xios==>❌error-403:", error);
      throw new Error(`Сталася синтаксична помилка при введенні імені «${name}»`);
    };
    //! Інша помилка
    console.log("🅰️xios==>❌error-(інша помилка):", error);
    throw error;
  };
};
