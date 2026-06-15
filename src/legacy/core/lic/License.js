import { GDate } from "../../helpers/ui/index.js";

export default class License {
  constructor(data) {
    this.meta = data instanceof Object ? data : { type: 'FREE' };
  }
  get isFull() {
    return true
    /** YYY */
    //return ~['PROF','TRIAL'].indexOf(this.meta.type) && this.expires > 0;
  };
  get type() {
    return this.meta.type
  }
  get expires() {
    return Math.ceil(GDate.diff(null, this.meta.expires_date) / 1000)
  }
  get expires_day() {
    return Math.ceil(GDate.diff(null, this.meta.expires_date) / (1000 * 60 * 60 * 24))
  }
  get active() {
    return this.meta.state == 1 || (this.meta.state == undefined && typeof this.meta.expires_day == "number" && this.meta.expires_day > 0)
  }
}