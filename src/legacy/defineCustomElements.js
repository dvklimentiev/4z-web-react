import UITreeSectionCell from "UIKit/TreeView/UITreeSectionCell.js"
import UITreeItemCell from "UIKit/TreeView/UITreeItemCell.js"

customElements.define("list-section-cell", UITreeSectionCell, { extends: "li" })
customElements.define("list-item-cell", UITreeItemCell, { extends: "li" })

export { }
