import GRes from 'GRes'
import { GDate } from "@/helpers/ui/index.js"
import { GQuery } from "@/helpers/ui/index.js"

export default class Settings {
	constructor(ajwsx){
		this.connector = ajwsx
	}
	/**
	* Получить локальные настройки проиложения. Настройки хряняться в LocalStorage
	* @return {Object} Объект с настройками
	*/
	getLocal(){
		let _setting = Object.assign(GRes.AppSettings.default, localStorage.getItem("_settings") ? JSON.parse(localStorage.getItem("_settings")) : {})
		_setting.language = typeof _setting.language === "string" && _setting.language !== "auto" ?  _setting.language : this.getSystemLanguage()
		return _setting
	}
	/**
	* Получить системный язык 
	*/
	getSystemLanguage(){
		let _lang = navigator ? (navigator.language || navigator.systemLanguage || navigator.userLanguage) : "en"
			_lang = _lang.substr(0, 2).toLowerCase()
		return	~GRes.App.languages.indexOf(_lang) ? _lang : Res.App.languages[0]
	}
	/**
	* Сохранить локальные настройки проиложения в LocalStorage
 	* @param {Object} settings Объект с локальными настройками приложения 
	*/
	setLocal(settings){
		localStorage.setItem("_settings", JSON.stringify(settings))
		return Object.assign(GRes.AppSettings.default, settings)
	}
	getLicenses(unit, callback){
		let request = {
			id: unit
		}
		this.connector.query("licenses.get.unit", request, function(outData){
			if (typeof callback === "function")	callback(outData)
		})
	}
	/**
 	* Получить сведения о текущей установленной базовой стоимости лицензий
 	* @param {Function} callback Функция обратного вызова
 	*/
	getCurrentBaseRate(currency, callback){
		let request = {currency: currency}
		this.connector.query("licenses.get.base", request, function(outData){
			if (typeof callback === "function")	callback(outData)
		})
	}
	/**
 	* Получить информацию о текущих подписках и неоплаченных заказах версии Prof
 	* @param {Function} callback Функция обратного вызова
 	*/
	getCurrentLicenses(unit, callback){
		let lics = []
		this.getLicenses(unit, res => {

			if (res.error){
				console.error(res.error)
				if (typeof callback === "function")	callback([])
			} else {
				console.log("getCurrentLicenses", res.responseData)
				if (Array.isArray(res.responseData) && res.responseData.length) { //проверим что вернул сервер				
					lics = res.responseData
					.filter(l => {
						//фильтрация только лицензий ПРОФ
						return l.type == "PROF"
					})
					.filter(l=> {
						//фильтрация только текущие (активные) лицензии ПРОФ
						//либо новые заказа
						return ((typeof l.expires_day == "number" && l.expires_day > 0) || l.state != 1)
					}) 
					.filter(l => {
						//Период жизни неактивного заказа 3 дня
						let diff = GDate.diff(l.create)
						return l.state == 1 || Math.round(diff/(1000 * 60 * 60 * 24)) <= 3
					})
					.sort((l1,l2)=>{
						//сортировка по возрастанию даты создания лицензии
						return (l1.create ? new Date(l1.create).getTime() : 0) > (l2.create ? new Date(l2.create).getTime() : 0)
					})
				}
				if (typeof callback === "function")	callback(lics)	
			}
		})
	}
	/**
 	* Получить информацию о сервере приложений
	* @param {Function} callback Функция обратного вызова
	*/
	getServerAbout(callback){
		let cData = {action: 'get_about'}
		this.connector.query(cData, function(outData){
			if (typeof callback === "function")	callback(outData)
		})
	}
	/**
 	* Получить информацию об имеющихся обновлениях
 	* @param {Object} data			Объект с информацией о текущей версии 
 	* @param {Function} callback	Функция обратного вызова
 	*/
	updateApplication(callback){
		let _Setting = {
			url: GRes.App.source.update.url,
		}
	
		let _request = {
			version:GRes.App.ver, 
			os: detect.parse(navigator.userAgent).os.family,
		} 

		let cData = {
			action: 'update',
			data: JSON.stringify(_request),
		}

		GQuery(_Setting, cData, function(outData){
			if (typeof callback === "function")	callback(outData)
		})
	}
	/** 
	* Создать новую лицензию  
	* @param {Object} data Объект, содержащий настройки
	* @param {Function} callback Функция обратного вызова
	*/
	createLicense(request, callback) {
		this.connector.query('licenses.create', request, function(outData){
			if (typeof callback === "function")	callback(outData)
		})
	}
	/** 
	* Создать новую платежную операцию (для оплаты лицензии) 
	* @param {Object} data Данные заказа лицензии
	* @param {Function} callback Функция обратного вызова
	*/
	createPayment(data, callback) {
		var cData = { 
			action: 'create_license_payment',
			data: JSON.stringify(data)
		}
		this.connector.query(cData, function(outData){
			if (typeof callback === "function")	callback(outData)
		})
	}	
	/** 
	* Создать новый счет (для заказа лицензии) 
	* @param {Object} data Данные заказа лицензии
	* @param {Function} callback Функция обратного вызова
	*/
	createInvoicePayment(data, callback) {
		var cData = { 
			action: 'create_invoice_payment',
			data: JSON.stringify(data)
		}

		this.connector.query(cData, function(outData){
			if (typeof callback === "function")	callback(outData)
		})
	}
	/**
 	* Удалить заказ лицензии
 	* @param {Number} id Идентификатор заказа лицензии  
 	* @param {Function} callback Функция обратного вызова 
 	*/	
	removeLicenseOrder(id, callback){
		let cData = { 
			action: 'remove_order_license',
			data: JSON.stringify({id: id})
		}
		this.connector.query(cData, function(outData){
	  		if (typeof callback === "function") callback(outData)
	  	})
	}  
	/**
 	* Сохранить настройки профиля организации 
 	* @param {Object} settings Объект, содержащий настройки
 	* @param {Function} callback Функция обратного вызова
	*/	
	setCompanyProfile(settings, callback){
		let cData = { 
	  		action: 'set_setting_unit',
	  		data: JSON.stringify(settings)
		}
		this.connector.query(cData, function(outData){
	  		if (typeof callback === "function")	callback(outData)
		})
	}
}