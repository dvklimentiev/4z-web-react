/**
*    Java Script
*	 date: 22.05.2024
*	 4Z  Application 
*    Equipments Module
*    (c) Copyright: 2022-2024, Autor: Klimentiev Dmitry Vladimirovich
*    email: dvklimentiev@gmail.com tel: +79058373107
*    All right reserved 
*/

import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'
import IEquipmentsFilter from './IEquipmentsFilter.js'

export default class EquipmentsManager {
    constructor(ajwsx) {
		if (!(ajwsx instanceof AJWSQuery)) throw new Error('Invalid parameter type')
		this.connector = ajwsx
	}
    find(filter, callback) {
      let _bound = this
      this.connector.query("equipments.find", filter, (result) => {
        if (typeof callback === "function") callback(result)
      })
    }
    tree(filter, callback) {
        this.connector.query("equipments.tree.get", filter, (result) => {
            if (typeof callback === "function") callback(result)
        })
    }
    get(id, callback) {
        let request = {
            id: parseInt(id),
        }
        this.connector.query("equipments.get", request, (result) => {
            if (typeof callback === "function") callback(result)
        })
    }
    getParameters(id, callback) {
        let filter = new IEquipmentsFilter()
        filter.id = id
        this.connector.query("equipments.parameters.get", filter, (res) => {
            if (typeof callback === "function") callback(res)
        })
    }
    /**
    * Запрашивает на сервере последние события из журнала событий.
    * @param {Function} callback   - Функция обратного вызова.
    * Возвращает Массив системных событий через обратный вызов функции callback. 
    * @return {ServerResponse<OBDeviceEnent[]>}   
    */
    getEventsLog(filter, callback) {
        filter.source_type = 0
        this.connector.query("events.log.find", filter, (res) => {
            let data = res.responseData
            if (data instanceof Array) {
                if (typeof callback == "function") callback(data)
            }
        })
    }
    /**
    * Запрашивает на сервере последние сведения о сеансах обследования.
    * @param {Function} callback   - Функция обратного вызова.
    * Возвращает Массив системных событий через обратный вызов функции callback. 
    * @return {OBServerResponse<Results[]>}   
    */
    getPublickKeySertificate(uid, callback) {
        let request = {
            node: uid,
            period: null
        }
        this.connector.query("ca.certificate.public", request, (res) => {
            if (typeof callback == "function") callback(res)
        })
    }
  }