import { Base64 } from "@/helpers/utils";

export default class VStorage {
  constructor(token) {
    let bound = this;
    bound.token = token;
  }
  save(data) {
    localStorage.setItem(this.token, Base64.encode(JSON.stringify(data)));
  }
  load() { // !!!!!
    try {
      let data = Base64.decode(localStorage.getItem(this.token));
      return JSON.parse(data);
    } catch (e) {
      return []
    }
  }
}
