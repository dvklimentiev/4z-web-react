import GRes from 'GRes'
import UIPopupMenu from 'UIKit/PopupMenu'
import ITreeViewDelegate from 'UIKit/TreeView/ITreeViewDelegate.js'
import UITreeSectionCell from 'UIKit/TreeView/UITreeSectionCell.js'
import UITreeItemCell from 'UIKit/TreeView/UITreeItemCell.js'
import ITreeItemState from 'UIKit/TreeView/ITreeItemState.js'

export default class UI_AnalyticsDelegate extends ITreeViewDelegate {
  constructor({
    onFetchAll,
    onFetchDataset,
    onCreateDataset,
    onEditDataset,
    onRemoveDataset,
  }) {
    super()
    this.dataSource = null
    this.onFetchAll = onFetchAll
    this.onFetchDataset = onFetchDataset
    this.onCreateDataset = onCreateDataset
    this.onEditDataset = onEditDataset
    this.onRemoveDataset = onRemoveDataset
    this.popupmenu = new UIPopupMenu().create({
      0: {
        index: 1,
        type: 'item',
        name: 'addItem',
        caption: { ru: 'Новый dataset', en: 'New Dataset' },
        enabled: true,
      },
    })
    this.popupmenu.on('select', () => {
      this.onCreateDataset({})
    })
  }
  numberOfNodes() {
    return this.dataSource ? this.dataSource.count : 0
  }
  cellForRowAt(position) {
    let item = this.dataSource.getRowAt(position)
    if (item) {
      let netStateTag = ITreeItemState.STATE_READY
      let countTag = 0

      if (this.dataSource.getChildrens(item.id).length) {
        var cell = new UITreeSectionCell(
          {
            id: item.id,
            parent: item.parent,
            name: item.name,
            description: item.description,
            state: netStateTag,
            count: countTag,
            avatar: GRes.Archives.listSection.icon,
          },
          GRes.Archives.listSection.popupmenu.items,
        )
      } else {
        var cell = new UITreeItemCell(
          {
            id: item.id,
            parent: item.parent,
            name: item.name,
            description: item.description,
            state: netStateTag,
            count: countTag,
            avatar: GRes.Archives.listitem.icon,
          },
          GRes.Archives.listitem.popupmenu.items,
        )
        cell.setLabel(ITreeItemState.STATE_READY, 8)
      }

      cell.on('command', (e) => {
        switch (e.index) {
          case 1:
            this.onCreateDataset({ id: item.id, name: item.name })
            break
          case 3:
            this.onEditDataset(cell, {
              id: item.id,
              name: item.name,
              description: item.description,
            })
            break
          case 4:
            this.onRemoveDataset({ id: item.id, name: item.name })
            break
        }
      })

      return cell
    } else {
      return null
    }
  }
  toggleNodeAt(bound) {
    // iStateStorage.save(bound.openedNodes())
  }
  selectNodeAt(bound, id, e) {
    if (id) {
      bound.activateCellAt(id)
      this.onFetchDataset(id)
    } else {
      this.popupmenu.show(e)
      const handle = (ev) => {
        if (!this.popupmenu.element.contains(ev.target)) {
          this.popupmenu.remove()
          document.removeEventListener('click', handle)
        }
      }
      document.addEventListener('click', handle)
    }
  }
  filterNodesAt(bound, arr) {}
}
