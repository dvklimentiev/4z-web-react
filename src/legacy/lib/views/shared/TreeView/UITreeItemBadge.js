import ITreeItemState from './ITreeItemState.js'

export default class UITreeItemBadge {
	constructor(){
		let _bound = this	
		_bound.element = document.createElement("div")
		_bound.element.classList.add("dialog__status")
	
		_bound.counter = document.createElement("div")
		_bound.counter.classList.add("counter_number")

		_bound.element.appendChild(_bound.counter)
	}
	setData(state, count){
		let _bound = this	
		switch (state){
			case ITreeItemState.STATE_UNREAD:
				_bound.element.classList.remove("dialog__status--accept");
				_bound.element.classList.remove("dialog__status--left");
				_bound.element.classList.add("dialog__status--active");
			break;
			/*case "STATE_INBOX":
				_bound.element.classList.remove("dialog__status--accept");
				_bound.element.classList.remove("dialog__status--active");
				_bound.element.classList.add("dialog__status--left");
			break;
			case "STATE_LINK":
				_bound.element.classList.remove("dialog__status--active");
				_bound.element.classList.remove("dialog__status--left");
				_bound.element.classList.add("dialog__status--accept");
			break;*/
			case ITreeItemState.STATE_DISABLE:
			default:
				_bound.element.classList.remove("dialog__status--accept");
				_bound.element.classList.remove("dialog__status--left");
				_bound.element.classList.remove("dialog__status--active");
			break;
		};
		if (count>0) {
			//_bound.counter.style.display="block"
			if(count <= 99){
				_bound.counter.innerHTML = Number(count)
			} else if (count>99) {
				_bound.counter.innerHTML='99+'
			}
		} else {
			_bound.counter.innerHTML=''
			//_bound.counter.style.display="none"	
		}
	}
}