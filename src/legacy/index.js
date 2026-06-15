import './prototypeExtensions.js';
import './defineCustomElements.js';
import startApplication from "./core/index.js";
import { getUrlParams } from "./helpers/utils/index.js";
import './index.css';

const params = getUrlParams(window.location.href);

if (document.readyState=='complete') { 
	startApplication(params);
} else { 
  if (window.attachEvent) { 
	  window.attachEvent('onload',startApplication.bind(this, params)); 
	} else {
	  window.addEventListener('load',startApplication.bind(this, params), false);
	}
};
