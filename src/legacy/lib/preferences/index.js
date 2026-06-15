import GRes from 'GRes'

export default class Preferences{
	constructor(){}
  static G_LOC;
   /**
   * Получить локальные настройки интерфейса. Настройки хряняться в LocalStorage
   * @return {Object} Объект с настройками
   */
  getLocalPreferences(){
	let setting = Object.assign(GRes.UIPreferences.default, localStorage.getItem("_ui") ? JSON.parse(localStorage.getItem("_ui")) : {})
	return setting
  };
   /**
   * Получить сохраненный параметр настроек интерфейса. Настройки хряняться в LocalStorage
   * @return {Object} Объект с настройками
   */
  getLocalPreference(name){
	  let obj = this.getLocalPreferences()
	  return name in obj ? obj[name] : null
  };
  /**
   * Сохранить локальные настройки проиложения в LocalStorage
   * @param {Object} settings Объект с локальными настройками приложения 
   */
  setLocalPreferences(settings){
	localStorage.setItem("_ui", JSON.stringify(settings)); 
	return Object.assign(GRes.UIPreferences.default, settings);
  }
  /**
   * Сохранить параметр настроек проиложения в LocalStorage
   * @param {Object} settings Объект с локальными настройками приложения 
   */
   setLocalPreference(param, val){
	let params = this.getLocalPreferences()
	if (param in params) {
		params[param] = val 
		localStorage.setItem("_ui", JSON.stringify(params))
	}  
  }
}