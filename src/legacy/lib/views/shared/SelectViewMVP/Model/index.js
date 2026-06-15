export default class SelectModel {
  constructor(value = 0) {
    this.value = value
  }

  setValue(value) {
    this.value = value
  }

  getValue() {
    return this.value
  }
}
