

import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'
import ISensorsFilter from './ISensorsFilter.js'


export default class SensorsManager {
  constructor(ajwsx) {
		if (!(ajwsx instanceof AJWSQuery)) throw new Error('Invalid parameter type')
		this.connector = ajwsx
	} 
  /**
    * Запрашивает на сервере последние события из журнала событий.
    * @param {Function} callback   - Функция обратного вызова.
    * Возвращает Массив системных событий через обратный вызов функции callback. 
    * @return {OBServerResponse<Event[]>}   
  */
  getEventsLog(filter, callback){ 
    this.connector.query("events.log.find", filter, (res)=>{
      let data = res.responseData
      if (data instanceof Array) {
            if (typeof callback == "function") callback(data)
      }
    })
  }
  getParameters(id, callback) {
    let filter = new ISensorsFilter()
    filter.id = id
    this.connector.query("sensors.parameters.get", filter, (result) => {
        if (typeof callback === "function") callback(result)
      })
  }
  get(id, callback) {
    let filter = new ISensorsFilter()
    filter.id = id
    this.connector.query("sensors.get", filter, (result) => {
      if (typeof callback === "function") callback(result)
    })
  }
}