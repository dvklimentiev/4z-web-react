import UIGridCellView from "./UIGridCellView"
import './main.scss'

export default class UIGridBeforeCellView extends UIGridCellView {
    constructor() {
        super()
        let bundle = this
        bundle.element.classList.add('__before')
        bundle.element.addEventListener('click', (e) => {
            bundle.emit('select', e)
        })
    }
}