import UIPopupWindow from "./UIPopupWindow"

/**
* gWindow = new GWindows()
* gWindow.Open("[Text Заголовок окна]",
*				  "[HTML Содержимое окна] or [HTML Object]",
*				  {mode:'FIXED',width:"200px",height:"230px"}
*			)
*/

export default class UIWindowManager {
    static MODE_FULL = 'FULL'
    static MODE_FIXED = 'FIXED'
    static MODE_MODAL = 'MODAL'

    constructor(root){
        this._handler == 0
        this.root = root instanceof HTMLElement ? root : null
    }

    build(caption, content, settings) {
        if (settings == undefined)
          settings = {
            mode: this.constructor.MODE_FULL,
            width: '700px',
            height: '400px',
            control: { close: true, minimize: false, resize: false },
          }
    
        let bundle = new UIPopupWindow(this._handler, settings)
        console.log(bundle)
        if (this.root) this.root.appendChild(bundle.element)
        else throw Error("Root component is undefined")

        bundle.setCaption(caption)
        bundle.setContent(content)
        bundle.show()
        return bundle
    }
}