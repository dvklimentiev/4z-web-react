/**
*    Java Script
*	 date: 22.05.2024
*	 4Z  Application 
*    Equipments Module
*    (c) Copyright: 2022-2024, Autor: Klimentiev Dmitry Vladimirovich
*    email: dvklimentiev@gmail.com tel: +79058373107
*    All right reserved 
*/

export default class Equipment {
    constructor(data) {
      this.currentError = null
      this._meta = {
        id: data.id,                
        uid: data.uid,               
        unit: data.unit,               
        units_name: data.units_name,        
        model_id: data.model_id,          
        model_name: data.model_name,        
        name: data.name,              
        kind: data.kind,              
        is_portable: data.is_portable,       
        location: data.location,          
        date_made: data.date_made,         
        date_distrib: data.date_distrib,      
        date_activate: data.date_activate,     
        enable: data.enable,             
        description: data.description,
        docs: data.docs,              
        deleted: data.deleted,            
        errors: data.errors,       
        owner: data.owner,
        permission: data.permission,
        schema: data.schema,
        time_operating: data.timeOperating,
      }
      this.schedules = null
      Object.seal(this._meta)
    }
    get id() {
      return this._meta.id
    }
    set id(val) {
      this._meta.id = val
    }
    get uid() {
      return this._meta.uid
    }
    set uid(val) {
      this._meta.uid = val
    }
    get name() {
      return this._meta.name
    }
    set name(newValue) {
      if (typeof newValue === "string") this._meta.name = newValue
    }
    get modelName() {
      return this._meta.model
    }
    get schema() {
      return this._meta.schema
    }
    get data() {
      return this._meta
    }
    get itemData() {
      return {
        id: this.id,
        name: this._meta.name,
        model: this._meta.model,
        description: this._meta.description,
        isConnected: this.state instanceof DState,
        isError: this.isError,
        errors: this._meta.errors,
      }
    }
    get isConnected() {
      return false
    }
    get geolocation() {
      return this._meta ? this._meta.location || null : null
    }
    set geolocation(geolocation) {
      this._meta.geolocation = geolocation
    }
    get options() {
      return {
        name: this._meta.name,
        unit: this._meta.unit,
        units_name: this._meta.units_name,
        description: this._meta.description,
        location: this._meta.location,
      }
    }
    get isError() {
      return typeof this._meta.errors == "number" && this._meta.errors > 0
    }
    get isScheduled() {
      return false
    }
    get hasPermission() {
      return this._meta.permission
    }
    set hasPermission(value) {
      this._meta.permission = Boolean(value)
    }
  }