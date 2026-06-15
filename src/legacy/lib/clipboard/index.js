export default class Clipboard {
    constructor() {
      this.text = ''
    }
    writeText(t) {
      if (typeof t === 'string') {
        this.text = t
        try {
          navigator.clipboard.writeText(t)
        } catch (err) {
          /* ... */
        }
      }
    }
    clear() {
      navigator.clipboard.writeText('')
      this.text = ''
    }
    readText() {
      return typeof this.text === 'string' ? this.text : ''
    }
  }