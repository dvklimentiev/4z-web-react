import User from './User.js'

export default class CurrentUser extends User{
  constructor(data, ajwsx){
      super(data)
      let _Object_Bound = this
      this.ajwsx = ajwsx
    //   if (user) _Object_Bound = Object.assign(_Object_Bound, user)
  }
  getAdmin(){
      return !!this.meta.admin
  }
  getMail(){
      return this.meta.email
  }
  isValid(){
      return Number(this.meta.wuid) > 0 && Number(this.meta.id) > 0
  }
  logout(callback){
      var cData = {
          uId: this.uId
      }
      this.ajwsx.query("user.signOut", cData, function(outData){
        if (typeof callback === "function") callback(outData)
      })
  }
}
