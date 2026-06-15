/**
*    Java Script
*	 date: 22.05.2024
*	 4Z  Application 
*    Equipments Module
*    (c) Copyright: 2022-2024, Autor: Klimentiev Dmitry Vladimirovich
*    email: dvklimentiev@gmail.com tel: +79058373107
*    All right reserved 
*/

export default class EquipmentsDataSourse {
    constructor(data) {
      this._sourse = []
      this.search = null
  
      if (data instanceof Array) this.sourse = data
    }
    get sourse() {
      return this._sourse
    }
    set sourse(val) {
      if (!(val instanceof Array)) return
      this._sourse = []
      val.forEach(it => {
        this._sourse.push(it)
      })
    }
    getChildrens(id) {
      return this.sourse.filter(it => { return it.parent == id })
    }
    tree(id) {
      return this.getChildrens(id).reduce((res, it) => {
        return res.concat(this.tree(it))
      }, [id])
    }
    get count() {
      return this.sourse.length || 0
    }
    getPositionAt(val) {
      return this.sourse.indexOf(val.toString())
    }
    getRowAt(position) {
      return this.sourse[position]
    }
  }