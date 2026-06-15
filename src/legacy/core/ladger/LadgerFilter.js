/**
*   Java Script
*	date: 01.08.2024
*	4Z  Application 
*   Ladger Module
*   (c) Copyright: 2022-2024, Autor: Klimentiev Dmitry Vladimirovich
*   email: dvklimentiev@gmail.com tel: +79058373107
*   All right reserved 
*/

export default class LadgerFilter {
    constructor(_data){
      this.unit             = null
      this.dateStart		= null
      this.dateFinish		= null
      this.ids		        = null
      this.page			    = 0
  
      Object.seal(this)
      if (_data instanceof Object) this.data = _data
    }
    set data(value) {
      this.dateStart   = typeof value.dateStart === 'string'  && value.dateStart !== ""  ? value.dateStart : null
      this.dateFinish  = typeof value.dateFinish === 'string' && value.dateFinish !== "" ? value.dateFinish : null
      this.unit        = typeof value.unit === 'number'                                  ? value.unit : null
      this.ids         = value.ids instanceof Array                                      ? value.ids : null
      this.page        = typeof value.page === 'number'       && value.page >= 0         ? value.page : 0
    }
    get data() {
      return { 
        dateStart: this.dateStart,
        dateFinish: this.dateFinish,
        unit: this.unit,
        ids: this.ids,
        page: this.page
      }
    }
}