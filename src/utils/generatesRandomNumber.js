export function generatesRandomNumber(min, max) {
	return Math.floor(Math.random() * (max - min + 1)) + min;
}
