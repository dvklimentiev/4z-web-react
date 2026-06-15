import { htmlspecialchars } from "@/helpers/utils"
import { GMain } from '@/helpers/ui'
import './main.scss'

export default class UIField {
	constructor(data){
		let _bound = this
		_bound.type = data.type

		_bound.element = document.createElement("div");
		_bound.element.classList.add("chat-info__item");

		let vInfoContainer = document.createElement("div");
			vInfoContainer.classList.add("icon-block");

		let vIcon = document.createElement("div");
			vIcon.classList.add("icon-block__img");

		let vIconImg = document.createElement("img");
			vIconImg.src = data.icon;

		vIcon.appendChild(vIconImg);

		let vText = document.createElement("div");
			vText.classList.add("grv_watch__info-container");

		if (_bound.type=="info"){
			let vComment = document.createElement("span");
				vComment.innerHTML = data.caption ? data.caption + ": " : "";
				_bound.element.Span = document.createElement("span");
			if (data.value) _bound.element.Span.innerHTML = data.value;
				vText.appendChild(vComment);
				vText.appendChild(_bound.element.Span);
		} else {
			_bound.element.Input = document.createElement(_bound.type);
			_bound.element.Input.classList.add("info-form__editable-field");

				if (_bound.type === "input") _bound.element.Input.setAttribute("type", "text");
					_bound.element.Input.setAttribute("placeholder", data.placeholder);
					_bound.element.Input.setAttribute("name", data.name);
					if (_bound.type === "input" && data.value) _bound.element.Input.setAttribute("value", data.value);
				else if (data.value) _bound.element.Input.innerHTML=data.value;
					vText.appendChild(_bound.element.Input);
		};

		vInfoContainer.appendChild(vIcon);
		vInfoContainer.appendChild(vText);

		_bound.element.appendChild(vInfoContainer);
	}	
	hide(){
		let _bound = this
		_bound.element.classList.add("__hide")
	}
	show(){
		let _bound = this
		_bound.element.classList.remove("__hide")
	}
	setValue(value){
		let _bound = this
		if (_bound.type=="info" && (value === "" || value===undefined || value===null)) {
			_bound.hide();
		} else {
			_bound.show();
		}
		let innerValue = value !== undefined ? value : "";
		if (this.type == 'info' && GMain.isElement(_bound.element.Span)) _bound.element.Span.innerHTML = htmlspecialchars(innerValue);
		else if (GMain.isElement(_bound.element.Input)) _bound.element.Input.value = innerValue;
	}
	addStyle(style) {
		let _bound = this
		if (typeof style !== "string" || style == "") return
		_bound.element.classList.add(style)
	}
}