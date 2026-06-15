export default class Affiliate {
  constructor() {

  }
  static getCustomers(ajwsx, filter) {
    return new Promise((resolve, reject) => {
      var cData = {
        action: "affiliate.get.customers",
        data: filter
      }

      ajwsx.query(cData, response => {
        if (!response) reject(null)
        if (response && response.error) reject(response.error)
        else if (response && response.responseData) resolve(response.responseData)
        else reject(null)
      })
    })
  }
  static getDetail(ajwsx) {
    return new Promise((resolve, reject) => {
      var cData = {
        action: "affiliate.get.detail",
        data: null
      }

      ajwsx.query(cData, response => {
        if (!response) reject(null)
        if (response && response.error) reject(response.error)
        else if (response && response.responseData) resolve(response.responseData)
        else reject(null)
      })
    })
  }
}