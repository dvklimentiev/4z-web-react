export default class SelectPresenter {
  constructor(model, view, callbacks) {
    this.model = model
    this.view = view
    this.view.element.addEventListener('change', (e) => {
      const value = Number(this.view.element.firstChild.value)
      this.model.setValue(value)
      callbacks?.onChange(value)
    })

    this.updateView()
  }

  updateView() {
    const value = this.model.getValue()
    this.view.element.firstChild.selectedIndex = value
  }
}
