import { GDate } from '../ui/index.js';
import Preferences from 'Lib/preferences'

export function getUrlParams(search) {
  let hashes = search.slice(search.indexOf('?') + 1).split('&');
  let params = {};

  hashes.map((hash) => {
    const [key, val] = hash.split('=');
    params[key] = decodeURIComponent(val);
  });

  return params;
}

export function formatDate(date) {
  const addNonSignZero = (num, digitCount) => {
    const zeroCount = digitCount - String(num).length
    return '0'.repeat(zeroCount) + String(num)
  }

  const year = date.getFullYear()
  const month = addNonSignZero(date.getMonth() + 1, 2)
  const day = addNonSignZero(date.getDate(), 2)
  const dateString = `${year}-${month}-${day}`
  const hours = addNonSignZero(date.getHours(), 2)
  const minutes = addNonSignZero(date.getMinutes(), 2)
  const seconds = addNonSignZero(date.getSeconds(), 2)
  const milliseconds = addNonSignZero(date.getMilliseconds(), 3)
  const timeString = `${hours}:${minutes}:${seconds}.${milliseconds}`

  return dateString + ' ' + timeString
}

export function parseDate(str) {
  const [dateStr, timeStr] = str.split(' ')
  return new Date(dateStr + 'T' + timeStr)
}

function promoValidate(code) {
  code = code.replace(new RegExp(/[-|:|.|\/]/g), '');
  if (code.length == 0x11) {
    let n = parseInt(code.substring(0x4, 0x7), 0x10);
    if (typeof n === 'number') {
      let part1 = 0;
      for (let i = 0; i < 3; i++) {
        part1 += (n >> (4 * i)) & 0x00f;
      }
      if (!(part1 % 0xd)) {
        let part2 = code.substring(0x1, 0x4);
        if (part2 && !!~['TRL', 'PRF', 'LHT'].indexOf(part2)) {
          let part3 = parseInt(code.substring(0x7, 0x8), 0x10);
          let part4 = parseInt(code.substring(0x8, 0xa), 0x10);
          let part5 = parseInt(code.substring(0xa, 0xc), 0x10);
          let part6 = parseInt(code.substring(0xc, 0x10), 0x10);
          let part7 = parseInt(code.substring(0x10, 0x11), 0x10);

          if (
            (typeof part3 == 'number' &&
              typeof part4 == 'number' &&
              typeof part5 == 'number' &&
              typeof part6 == 'number' &&
              typeof part7 == 'number' &&
              !!~[0xa, 0xb, 0xc].indexOf(part3) &&
              !!~[0x01, 0x06, 0x0c, 0x18].indexOf(part4)) ||
            (part3 + part4 + part5 + part6) % 0x10 == part7
          )
            return true;
        }
      }
    }
  }
  return false;
}
class PromoOffer {
  constructor() {
    let bound = this;
    bound.licenseType = null;
    bound.promoType = null;
    bound.validity = null;
    bound.num = null;
    bound.price = null;
    bound.discount = null;
    Object.seal(bound);
  }
}
function parsePromoCode(code) {
  /** code  - P TRL AAA A 01 01 99
   *  bites - 1 234 567 8 9A BC DE
   *
   *  bite 1  prefix (reserve):
   *          P - promo
   *  bite 2-4 licenseType:
   *          TRL - TRIAL
   *          PRF - PROF
   *          LHT - LIGHT
   *  bite 5-7 checkSum:
   *          ~ HEX NUMBER 0x000-0xFFF
   *  bite 8 promoType:
   *          A - FIX PRICE
   *          B - DISCOUNT PERCENT
   *          C - FIX DISCOUNT
   *  bite 9-A validete, m:
   *          01-0C
   *  bite B-C num, users:
   *          ~ HEX NUMBER 0x00-0xFF [TRL - TRIAL LIC ONLY 05 NUM OF USER]
   *  bite D-10 discount OR price:
   *          ~ HEX NUMBER 0x00-0x64 (0-100%)
   *  bite 11 CSO check sum offer
   *
   **/
  code = code.replace(new RegExp(/[-|:|.|\/]/g), '');
  let promo = new PromoOffer();

  promo.promoType = parseInt(code.substring(7, 8), 0x10);
  promo.validity = parseInt(code.substring(8, 0xa), 0x10);
  promo.num = parseInt(code.substring(0xa, 0xc), 0x10);
  let val = parseInt(code.substring(0xc, 0x10), 0x10);

  switch (promo.promoType) {
    case 0xa:
      promo.price = val;
      break;
    case 0xb:
    case 0xc:
    default:
      if (val > 0x0 && val <= 0x5a) promo.discount = (val / 0x64).toFixed(2);
      else promo.discount = (0x0a / 0x64).toFixed(2);
      break;
  }

  let type = code.substring(1, 4);
  switch (type) {
    case 'TRL':
      promo.licenseType = 'TRIAL';
      break;
    case 'PRF':
    case 'LHT':
    default:
      promo.licenseType = 'PROF';
      break;
  }
  return promo;
}
class NounWithNums {
  constructor(words) {
    this.words = words;
  }
  getNoun(num) {
    let bound = this;
    num = num % 100;
    if (num > 19) num = num % 10;

    switch (num) {
      case 1:
        return bound.words[0];
      case 2:
      case 3:
      case 4:
        return bound.words[1];
      default:
        return bound.words[2];
    }
  }
}
function cutString(s, l) {
  if (!s) return '';
  var regexp = /:(\w+):/g;
  while ((result = regexp.exec(s))) {
    if (~GRes.Images.emoji.indexOf(result[1])) {
      l += result[0].length - 4; //Один смайл - 4 символа (примерно)
      if (result.index < l && result.index + result[0].length > l) {
        l = result.index + result[0].length;
        break;
      }
    }
  }
  s = s.substr(0, l) + (s.length > l ? '...' : '');

  return replaceShortCode(s); //result;
}
function smileReplacer(str, smile, offset, s) {
  if (~GRes.Images.emoji.indexOf(smile))
    return "<img src='/templates/default/img/smiles/" + smile + ".png' class='grv-wdgt__sticker' alt='" + smile + "'/>";
  else return str;
}
function timeOfDay() {
  let _cDate = new Date(),
    _ch = _cDate.getHours(),
    _arrRes = ['morning', 'day', 'evening', 'night'];

  switch (true) {
    case _ch >= 5 && _ch < 11:
      return _arrRes[0];
    case _ch >= 11 && _ch < 16:
      return _arrRes[1];
    case _ch >= 16 && _ch <= 23:
      return _arrRes[2];
    case _ch >= 0 && _ch < 5:
      return _arrRes[3];
    default:
      return '';
  }
}

function smartReplacer(str, code, offset, s) {
  let oResult = '';
  switch (code) {
    case 'greet':
      let _tOf = timeOfDay();
      oResult = GRes.Units.timeOf[_tOf][Preferences.G_LOC];
      break;
  }
  return oResult;
}
function replaceShortCode(s) {
  let oResult = s;
  oResult = oResult.replace(/:(\w+):/g, smileReplacer);
  oResult = oResult.replace(/%(\w+)%/g, smartReplacer);
  return oResult;
}

function prepareMessageTime(time) {
  let cTime;
  if (time) cTime = new Date(time);
  else cTime = new Date();
  return GDate.getTime(cTime);
}

export function htmlspecialchars(text) {
  function _r(s) {
    let symb = { '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }; //"&": "&amp;",
    return symb[s];
  }
  let _re = /[\<\>\"\']/g;
  return typeof text === 'string' ? text.replace(_re, _r) : text;
}

function splitParagraphs(text) {
  if (typeof text !== 'string') return [];
  else return text.split(new RegExp(/[\n]/g));
}
function defineURL(text) {
  function _replace(text) {
    let _href = /^(https?:\/\/)/.test(text) ? text : 'http://' + text;
    let _link = document.createElement('a');
    _link.classList.add('grv-watch__msgitem-text-link');
    _link.href = _href;
    _link.setAttribute('target', '_blank');
    _link.innerHTML = text;
    return _link.outerHTML;
  }
  let re = /(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\?])?([\%\da-zA-Z\=\_\?\&\:\.\/-]+)?/g;
  return text.replace(re, _replace);
}

function onlySticker(s) {
  var result = false;
  if (s.length == 2) {
    result = ~GRes.Images.emoji.indexOf(s);
  }
  return result;
}

/**
 * @param {string} s1 Исходная строка
 * @param {string} s2 Сравниваемая строка
 * @param {object} [costs] Веса операций { [replace], [replaceCase], [insert], [remove] }
 * @return {number} Расстояние Левенштейна
 */
function levenshtein(s1, s2, costs) {
  var i, j, l1, l2, flip, ch, chl, ii, ii2, cost, cutHalf;
  l1 = s1.length;
  l2 = s2.length;

  costs = costs || {};
  var cr = costs.replace || 1;
  var cri = costs.replaceCase || costs.replace || 1;
  var ci = costs.insert || 1;
  var cd = costs.remove || 1;

  cutHalf = flip = Math.max(l1, l2);

  var minCost = Math.min(cd, ci, cr);
  var minD = Math.max(minCost, (l1 - l2) * cd);
  var minI = Math.max(minCost, (l2 - l1) * ci);
  var buf = new Array(cutHalf * 2 - 1);

  for (i = 0; i <= l2; ++i) {
    buf[i] = i * minD;
  }

  for (i = 0; i < l1; ++i, flip = cutHalf - flip) {
    ch = s1[i];
    chl = ch.toLowerCase();

    buf[flip] = (i + 1) * minI;

    ii = flip;
    ii2 = cutHalf - flip;

    for (j = 0; j < l2; ++j, ++ii, ++ii2) {
      cost = ch === s2[j] ? 0 : chl === s2[j].toLowerCase() ? cri : cr;
      buf[ii + 1] = Math.min(buf[ii2 + 1] + cd, buf[ii] + ci, buf[ii2] + cost);
    }
  }
  return buf[l2 + cutHalf - flip];
}

function prepareLastMessageText(message) {
  //message as ObjectMessage
  let StatusText = '';
  if (message.file > 0) {
    if (message.filetype.match(/image.*(gif|jpg|jpeg|tiff|png)/)) {
      StatusText += GRes.Dialog.image[Preferences.G_LOC];
    } else {
      StatusText += GRes.Dialog.file[Preferences.G_LOC];
    }
  } else {
    StatusText += message.text;
  }
  return htmlspecialchars(StatusText);
}

function getCoords(el) {
  // кроме IE8-
  var box = el.getBoundingClientRect();

  var body = document.body;
  var docElem = document.documentElement;

  var scrollTop = window.pageYOffset || docElem.scrollTop || body.scrollTop;
  var scrollLeft = window.pageXOffset || docElem.scrollLeft || body.scrollLeft;

  var clientTop = docElem.clientTop || body.clientTop || 0;
  var clientLeft = docElem.clientLeft || body.clientLeft || 0;

  var top = box.top + scrollTop - clientTop;
  var bottom = box.bottom + scrollTop - clientTop;
  var left = box.left + scrollLeft - clientLeft;
  var right = box.right + scrollLeft - clientLeft;

  return {
    pos: window.innerHeight - top < 200 ? true : false,
    top: Math.round(window.innerHeight - top),
    bottom: Math.round(bottom),
    left: Math.round(left),
    right: Math.round(window.innerWidth - right),
  };
}

function insertTextAtCursor(el, text, offset) {
  //Функция вставляет символ в позицию курсора
  var val = el.value,
    endIndex,
    range,
    doc = el.ownerDocument;
  if (typeof el.selectionStart == 'number' && typeof el.selectionEnd == 'number') {
    endIndex = el.selectionEnd;
    el.value = val.slice(0, endIndex) + text + val.slice(endIndex);
    el.selectionStart = el.selectionEnd = endIndex + text.length + (offset ? offset : 0);
  } else if (doc.selection != 'undefined' && doc.selection.createRange) {
    el.focus();
    range = doc.selection.createRange();
    range.collapse(false);
    range.text = text;
    range.select();
  }
  //insertTextAtCursor -конец- Функция вставляет символ в позицию курсора
}
export function getCursorPos(input) {
  if ('selectionStart' in input && document.activeElement == input) {
    return {
      start: input.selectionStart,
      end: input.selectionEnd,
    };
  } else if (input.createTextRange) {
    var sel = document.selection.createRange();
    if (sel.parentElement() === input) {
      var rng = input.createTextRange();
      rng.moveToBookmark(sel.getBookmark());
      for (var len = 0; rng.compareEndPoints('EndToStart', rng) > 0; rng.moveEnd('character', -1)) {
        len++;
      }
      rng.setEndPoint('StartToStart', input.createTextRange());
      for (
        var pos = { start: 0, end: len };
        rng.compareEndPoints('EndToStart', rng) > 0;
        rng.moveEnd('character', -1)
      ) {
        pos.start++;
        pos.end++;
      }
      return pos;
    }
  }
  return -1;
}

function sizeConvert(size) {
  var filesizename = Array('b', 'Kb', 'Mb', 'Gb', 'Tb');
  var ipow = Math.floor(Math.log(size) / Math.log(1024), 0);
  var intResult = (size / Math.pow(1024, ipow)).toFixed(2);
  return size ? intResult + ' ' + filesizename[ipow] : '0 b';
}

function getTypeByMime(mimetype) {
  var types = {
    'image/png': 'Image',
    'image/gif': 'Image',
    'image/png': 'Image',
    'image/jpeg': 'Image',
    'application/pdf': 'PDF',
    'application/msword': 'Word',
    'application/vnd.ms-excel': 'Excel',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'Word',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'Excel',
  };
  return types[mimetype];
}

function passwdValidate(passw, check) {
  if (passw == undefined || check == undefined) return false;
  var validate = true;

  if (passw.value.length > 0) {
    var rating = checkPassword(passw.value);
    if (rating < 2) {
      showError(passw.parentNode, ' Пароль слишком простой');
      validate = false;
    } else {
      resetError(passw.parentNode);
    }
  } else {
    showError(passw.parentNode, ' Укажите пароль');
    validate = false;
    return validate;
  }

  if (passw.value != check.value && check.value !== '') {
    showError(check.parentNode, ' Пароли не совпадают');
    validate = false;
  } else if (check.value == '') {
    showError(check.parentNode, ' Укажите пароль повторно');
    validate = false;
  } else {
    resetError(check.parentNode);
  }
  return validate;
}

function checkPassword(str) {
  var len = str.length,
    iOf = {},
    rating,
    sum = 0,
    disp = 0;
  if (len < 6) return 0;
  for (var i = 0; i < len; i++) {
    iOf[i] = str.charCodeAt(i);
    sum += iOf[i];
  }

  for (var i = 0; i < len; i++) {
    disp += Math.pow(sum / len - iOf[i], 2);
  }
  rating = Math.round((3 * Math.sqrt(disp)) / 90);
  return rating;
}

function isMail(val) {
  return Boolean(typeof val === 'string' && val.match(/^[-._a-z0-9]+@(?:[a-z0-9][-a-z0-9]+\.)+[a-z]{2,6}$/i));
}
function isURL(val) {
  return Boolean(
    typeof val === 'string' &&
      val.match(
        /((([a-z]{3,9}:(?:\/\/)?)(?:[\-;:&=\+\$,\w]+@)?[a-z0-9\.\-]+|(?:www\.|[\-;:&=\+\$,\w]+@)[a-z0-9\.\-]+)((?:\/[\+~%\/\.\w\-_]*)?\??(?:[\-\+=&;%@\.\w_]*)#?(?:[\.\!\/\\\w]*))?)/i,
      ),
  );
}
function isPhone(val) {
  return Boolean(typeof val === 'string' && val.match(/^((8|\+7)[\- ]?)?(\(?\d{3}\)?[\- ]?)?[\d\- ]{7,10}$/));
}
function refinePhone(val) {
  return val.replace(/(\-|\(|\)|\s)/g, '').replace(/(^\8)/, '+7');
}
function generateWdgtLiteralCode(data) {
  var literalCode = `<script src="${GRes.App.source.widget.url}code/index.js" data-grv-id="${data.id}" data-grv-key="${data.hash}" async></script>`;
  return literalCode;
}
function generateReferralLinkLiteralCode(data) {
  if (!data) data = 1;
  let token = data.encodeToken();
  var literalCode = `${GRes.App.source.signup.url}&token=${token}`;
  return literalCode;
}

export function wrapNode(arr, wClass) {
  let inpNameWrap = document.createElement('div');

  if (arguments.length > 1)
    for (let i = 1; i < arguments.length; i++) {
      if (typeof arguments[i] === 'string') inpNameWrap.classList.add(arguments[i]);
    }

  if (arr instanceof Array)
    arr.forEach((el) => {
      if (el instanceof HTMLElement) inpNameWrap.appendChild(el);
    });
  else if (arr instanceof HTMLElement) inpNameWrap.appendChild(arr);

  return inpNameWrap;
}

function showSuccess(container, successMessage) {
  resetError(container);
  var msgElem = document.createElement('span');
  //msgElem.className = "grv-watch__error-message";
  msgElem.className = 'grv-watch__success-message';
  msgElem.innerHTML = successMessage;
  container.appendChild(msgElem);

  setTimeout(function () {
    msgElem.remove();
  }, 1000);
}

function showError(container, errorMessage) {
  container.classList.add('__error');
  if (container.lastChild.className == 'grv-watch__error-message') {
    container.removeChild(container.lastChild);
  }
  var msgElem = document.createElement('span');
  msgElem.className = 'grv-watch__error-message';
  msgElem.innerHTML = errorMessage;
  container.appendChild(msgElem);
}

function resetError(container) {
  container.classList.remove('__error');
  if (container.lastChild.className == 'grv-watch__error-message') {
    container.removeChild(container.lastChild);
  }
}

export const Base64 = {
  // private property
  _keyStr: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=',
  // public method for encoding
  encode: function (input) {
    var output = '';
    var chr1, chr2, chr3, enc1, enc2, enc3, enc4;
    var i = 0;
    input = Base64._utf8_encode(input);
    while (i < input.length) {
      chr1 = input.charCodeAt(i++);
      chr2 = input.charCodeAt(i++);
      chr3 = input.charCodeAt(i++);
      enc1 = chr1 >> 2;
      enc2 = ((chr1 & 3) << 4) | (chr2 >> 4);
      enc3 = ((chr2 & 15) << 2) | (chr3 >> 6);
      enc4 = chr3 & 63;
      if (isNaN(chr2)) {
        enc3 = enc4 = 64;
      } else if (isNaN(chr3)) {
        enc4 = 64;
      }
      output =
        output +
        this._keyStr.charAt(enc1) +
        this._keyStr.charAt(enc2) +
        this._keyStr.charAt(enc3) +
        this._keyStr.charAt(enc4);
    }
    return output;
  },
  // public method for decoding
  decode: function (input) {
    if (!input) input = '';
    var output = '';
    var chr1, chr2, chr3;
    var enc1, enc2, enc3, enc4;
    var i = 0;
    input = input.replace(/[^A-Za-z0-9\+\/\=]/g, '');
    while (i < input.length) {
      enc1 = this._keyStr.indexOf(input.charAt(i++));
      enc2 = this._keyStr.indexOf(input.charAt(i++));
      enc3 = this._keyStr.indexOf(input.charAt(i++));
      enc4 = this._keyStr.indexOf(input.charAt(i++));
      chr1 = (enc1 << 2) | (enc2 >> 4);
      chr2 = ((enc2 & 15) << 4) | (enc3 >> 2);
      chr3 = ((enc3 & 3) << 6) | enc4;
      output = output + String.fromCharCode(chr1);
      if (enc3 != 64) {
        output = output + String.fromCharCode(chr2);
      }
      if (enc4 != 64) {
        output = output + String.fromCharCode(chr3);
      }
    }
    output = Base64._utf8_decode(output);
    return output;
  },
  // private method for UTF-8 encoding
  _utf8_encode: function (string) {
    string = string.replace(/\r\n/g, '\n');
    var utftext = '';
    for (var n = 0; n < string.length; n++) {
      var c = string.charCodeAt(n);
      if (c < 128) {
        utftext += String.fromCharCode(c);
      } else if (c > 127 && c < 2048) {
        utftext += String.fromCharCode((c >> 6) | 192);
        utftext += String.fromCharCode((c & 63) | 128);
      } else {
        utftext += String.fromCharCode((c >> 12) | 224);
        utftext += String.fromCharCode(((c >> 6) & 63) | 128);
        utftext += String.fromCharCode((c & 63) | 128);
      }
    }
    return utftext;
  },
  // private method for UTF-8 decoding
  _utf8_decode: function (utftext) {
    var string = '';
    var i = 0;
    var c, c1, c2;
    c = c1 = c2;
    while (i < utftext.length) {
      c = utftext.charCodeAt(i);
      if (c < 128) {
        string += String.fromCharCode(c);
        i++;
      } else if (c > 191 && c < 224) {
        c2 = utftext.charCodeAt(i + 1);
        string += String.fromCharCode(((c & 31) << 6) | (c2 & 63));
        i += 2;
      } else {
        c2 = utftext.charCodeAt(i + 1);
        c3 = utftext.charCodeAt(i + 2);
        string += String.fromCharCode(((c & 15) << 12) | ((c2 & 63) << 6) | (c3 & 63));
        i += 3;
      }
    }
    return string;
  },
};
function _arrayBufferToBase64(buffer) {
  let binary = '';
  let bytes = new Uint8Array(buffer);
  let len = bytes.byteLength;
  for (var i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return window.btoa(binary);
}
/**
 * Creates an anchor element `<a></a>` with
 * the base64 pdf source and a filename with the
 * HTML5 `download` attribute then clicks on it.
 * @param  {string} pdf
 * @return {void}
 */
function downloadPDF(name, data) {
  const linkSource = `data:application/pdf;base64,${data}`;
  const downloadLink = document.createElement('a');
  downloadLink.href = linkSource;
  downloadLink.download = name;
  downloadLink.click();
}
export function downloadJSON(content, fileName, contentType) {
  var downloadLink = document.createElement('a');
  var file = new Blob([content], { type: contentType });
  downloadLink.href = URL.createObjectURL(file);
  downloadLink.download = fileName;
  downloadLink.click();
}
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function parse_url(url) {
  // example 1: parse_url('http://example.com:3000/pathname/?search=test#hash');
  // returns 1: {protocol: 'http:', hostname: 'example.com', port: '3000', pathname: '/pathname/', search: '?search=test', hash: '#hash', host: 'example.com:3000'}

  var parser = document.createElement('a');
  parser.href = url;

  return parser;
}

/**
 * _capsLockDetect определяет состояние клавиши Caps Lock,
 * анализируя нажатую клавишу.
 * Она вызывается при нажитии клавиши (при событиях keypress и keydown).
 */

export function _capsLockDetect(e) {
  let _EE = this;
  if (!_EE || !e) return;

  let n = e.keyCode ? e.keyCode : e.charCode;
  if (e.type == 'keypress') {
    let c = String.fromCharCode(n);
    let cUC = c.toUpperCase();
    let cLC = c.toLowerCase();
    if (cUC != cLC) _EE.emit('capslock', (e.shiftKey && cLC == c) || (!e.shiftKey && cUC == c));
  } else if (e.type == 'keydown' && n == 20) _EE.emit('capslock', false);
}

/**
 * Compares two software version numbers (e.g. "1.7.1" or "1.2b").
 *
 * @param {string} v1 The first version to be compared.
 * @param {string} v2 The second version to be compared.
 * @param {object} [options] Optional flags that affect comparison behavior:
 *         lexicographical: true - compares each part of the version strings lexicographically instead of
 *         naturally; this allows suffixes such as "b" or "dev" but will cause "1.10" to be considered smaller than
 *         "1.2".
 *
 *         zeroExtend: true - changes the result if one version string has less parts than the other. In
 *         this case the shorter string will be padded with "zero" parts instead of being considered smaller.
 * @returns {number|NaN}
 *    0		if the versions are equal
 *    1		negative integer iff v1 < v2
 *   -1		positive integer iff v1 > v2
 *  NaN		if either version string is in the wrong format
 */

function versionCompare(v1, v2, options) {
  var lexicographical = options && options.lexicographical,
    zeroExtend = options && options.zeroExtend,
    v1parts = v1.split('.'),
    v2parts = v2.split('.');

  function isValidPart(x) {
    return (lexicographical ? /^\d+[A-Za-z]*$/ : /^\d+$/).test(x);
  }

  if (!v1parts.every(isValidPart) || !v2parts.every(isValidPart)) {
    return NaN;
  }

  if (zeroExtend) {
    while (v1parts.length < v2parts.length) v1parts.push('0');
    while (v2parts.length < v1parts.length) v2parts.push('0');
  }

  if (!lexicographical) {
    v1parts = v1parts.map(Number);
    v2parts = v2parts.map(Number);
  }

  for (var i = 0; i < v1parts.length; ++i) {
    if (v2parts.length == i) {
      return 1;
    }

    if (v1parts[i] == v2parts[i]) {
      continue;
    } else if (v1parts[i] > v2parts[i]) {
      return 1;
    } else {
      return -1;
    }
  }

  if (v1parts.length != v2parts.length) {
    return -1;
  }

  return 0;
}
function openExternalLink(url) {
  window.open(url);
}
/* function parse_url(href) {
	var match = href.match(/^(https?\:)\/\/(([^:\/?#]*)(?:\:([0-9]+))?)(\/[^?#]*)(\?[^#]*|)(#.*|)$/);
	return match && {
			protocol: match[1],
			host: match[2],
			hostname: match[3],
			port: match[4],
			pathname: match[5],
			search: match[6],
			hash: match[7]
	};
}; */

/**
 * Detect.js: User-Agent Parser
 * https://github.com/darcyclarke/Detect.js
 * Dual licensed under the MIT and GPL licenses.
 *
 * @version 2.2.2
 * @author Darcy Clarke
 * @url http://darcyclarke.me
 * @createdat Mon Oct 26 2015 08:21:54 GMT-0200 (Horário brasileiro de verão)
 *
 * Based on UA-Parser (https://github.com/tobie/ua-parser) by Tobie Langel
 *
 * Example Usage:
 * var agentInfo = detect.parse(navigator.userAgent);
 * console.log(agentInfo.browser.family); // Chrome
 *
 */
(function (root, undefined) {
  // Shim Array.prototype.map if necessary
  // Production steps of ECMA-262, Edition 5, 15.4.4.19
  // Reference: http://es5.github.com/#x15.4.4.19
  if (!Array.prototype.map) {
    Array.prototype.map = function (callback, thisArg) {
      var T, A, k;
      if (this == null) {
        throw new TypeError(' this is null or not defined');
      }
      // 1. Let O be the result of calling ToObject passing the |this| value as the argument.
      var O = Object(this);
      // 2. Let lenValue be the result of calling the Get internal method of O with the argument "length".
      // 3. Let len be ToUint32(lenValue).
      var len = O.length >>> 0;
      // 4. If IsCallable(callback) is false, throw a TypeError exception.
      // See: http://es5.github.com/#x9.11
      if (typeof callback !== 'function') {
        throw new TypeError(callback + ' is not a function');
      }
      // 5. If thisArg was supplied, let T be thisArg; else let T be undefined.
      if (thisArg) {
        T = thisArg;
      }
      // 6. Let A be a new array created as if by the expression new Array(len) where Array is
      // the standard built-in constructor with that name and len is the value of len.
      A = new Array(len);
      // 7. Let k be 0
      k = 0;
      // 8. Repeat, while k < len
      while (k < len) {
        var kValue, mappedValue;
        // a. Let Pk be ToString(k).
        //   This is implicit for LHS operands of the in operator
        // b. Let kPresent be the result of calling the HasProperty internal method of O with argument Pk.
        //   This step can be combined with c
        // c. If kPresent is true, then
        if (k in O) {
          // i. Let kValue be the result of calling the Get internal method of O with argument Pk.
          kValue = O[k];
          // ii. Let mappedValue be the result of calling the Call internal method of callback
          // with T as the this value and argument list containing kValue, k, and O.
          mappedValue = callback.call(T, kValue, k, O);
          // iii. Call the DefineOwnProperty internal method of A with arguments
          // Pk, Property Descriptor {Value: mappedValue, : true, Enumerable: true, Configurable: true},
          // and false.
          // In browsers that support Object.defineProperty, use the following:
          // Object.defineProperty(A, Pk, { value: mappedValue, writable: true, enumerable: true, configurable: true });
          // For best browser support, use the following:
          A[k] = mappedValue;
        }
        // d. Increase k by 1.
        k++;
      }
      // 9. return A
      return A;
    };
  }
  // Detect
  var detect = (root.detect = (function () {
    // Context
    var _this = function () {};
    // Regexes
    var regexes = {
      browser_parsers: [
        {
          regex: '^(Opera)/(\\d+)\\.(\\d+) \\(Nintendo Wii',
          family_replacement: 'Wii',
          manufacturer: 'Nintendo',
        },
        {
          regex: '(SeaMonkey|Camino)/(\\d+)\\.(\\d+)\\.?([ab]?\\d+[a-z]*)',
          family_replacement: 'Camino',
          other: true,
        },
        {
          regex: '(Pale[Mm]oon)/(\\d+)\\.(\\d+)\\.?(\\d+)?',
          family_replacement: 'Pale Moon (Firefox Variant)',
          other: true,
        },
        {
          regex: '(Fennec)/(\\d+)\\.(\\d+)\\.?([ab]?\\d+[a-z]*)',
          family_replacement: 'Firefox Mobile',
        },
        {
          regex: '(Fennec)/(\\d+)\\.(\\d+)(pre)',
          family_replacment: 'Firefox Mobile',
        },
        {
          regex: '(Fennec)/(\\d+)\\.(\\d+)',
          family_replacement: 'Firefox Mobile',
        },
        {
          regex: 'Mobile.*(Firefox)/(\\d+)\\.(\\d+)',
          family_replacement: 'Firefox Mobile',
        },
        {
          regex: '(Namoroka|Shiretoko|Minefield)/(\\d+)\\.(\\d+)\\.(\\d+(?:pre)?)',
          family_replacement: 'Firefox ($1)',
        },
        {
          regex: '(Firefox)/(\\d+)\\.(\\d+)(a\\d+[a-z]*)',
          family_replacement: 'Firefox Alpha',
        },
        {
          regex: '(Firefox)/(\\d+)\\.(\\d+)(b\\d+[a-z]*)',
          family_replacement: 'Firefox Beta',
        },
        {
          regex: '(Firefox)-(?:\\d+\\.\\d+)?/(\\d+)\\.(\\d+)(a\\d+[a-z]*)',
          family_replacement: 'Firefox Alpha',
        },
        {
          regex: '(Firefox)-(?:\\d+\\.\\d+)?/(\\d+)\\.(\\d+)(b\\d+[a-z]*)',
          family_replacement: 'Firefox Beta',
        },
        {
          regex: '(Namoroka|Shiretoko|Minefield)/(\\d+)\\.(\\d+)([ab]\\d+[a-z]*)?',
          family_replacement: 'Firefox ($1)',
        },
        {
          regex: '(Firefox).*Tablet browser (\\d+)\\.(\\d+)\\.(\\d+)',
          family_replacement: 'MicroB',
          tablet: true,
        },
        {
          regex: '(MozillaDeveloperPreview)/(\\d+)\\.(\\d+)([ab]\\d+[a-z]*)?',
        },
        {
          regex: '(Flock)/(\\d+)\\.(\\d+)(b\\d+?)',
          family_replacement: 'Flock',
          other: true,
        },
        {
          regex: '(RockMelt)/(\\d+)\\.(\\d+)\\.(\\d+)',
          family_replacement: 'Rockmelt',
          other: true,
        },
        {
          regex: '(Navigator)/(\\d+)\\.(\\d+)\\.(\\d+)',
          family_replacement: 'Netscape',
        },
        {
          regex: '(Navigator)/(\\d+)\\.(\\d+)([ab]\\d+)',
          family_replacement: 'Netscape',
        },
        {
          regex: '(Netscape6)/(\\d+)\\.(\\d+)\\.(\\d+)',
          family_replacement: 'Netscape',
        },
        {
          regex: '(MyIBrow)/(\\d+)\\.(\\d+)',
          family_replacement: 'My Internet Browser',
          other: true,
        },
        {
          regex: '(Opera Tablet).*Version/(\\d+)\\.(\\d+)(?:\\.(\\d+))?',
          family_replacement: 'Opera Tablet',
          tablet: true,
        },
        {
          regex: '(Opera)/.+Opera Mobi.+Version/(\\d+)\\.(\\d+)',
          family_replacement: 'Opera Mobile',
        },
        {
          regex: 'Opera Mobi',
          family_replacement: 'Opera Mobile',
        },
        {
          regex: '(Opera Mini)/(\\d+)\\.(\\d+)',
          family_replacement: 'Opera Mini',
        },
        {
          regex: '(Opera Mini)/att/(\\d+)\\.(\\d+)',
          family_replacement: 'Opera Mini',
        },
        {
          regex: '(Opera)/9.80.*Version/(\\d+)\\.(\\d+)(?:\\.(\\d+))?',
          family_replacement: 'Opera',
        },
        {
          regex: '(OPR)/(\\d+)\\.(\\d+)(?:\\.(\\d+))?',
          family_replacement: 'Opera',
        },
        {
          regex: '(webOSBrowser)/(\\d+)\\.(\\d+)',
          family_replacement: 'webOS',
        },
        {
          regex: '(webOS)/(\\d+)\\.(\\d+)',
          family_replacement: 'webOS',
        },
        {
          regex: '(wOSBrowser).+TouchPad/(\\d+)\\.(\\d+)',
          family_replacement: 'webOS TouchPad',
        },
        {
          regex: '(luakit)',
          family_replacement: 'LuaKit',
          other: true,
        },
        {
          regex: '(Lightning)/(\\d+)\\.(\\d+)([ab]?\\d+[a-z]*)',
          family_replacement: 'Lightning',
          other: true,
        },
        {
          regex: '(Firefox)/(\\d+)\\.(\\d+)\\.(\\d+(?:pre)?) \\(Swiftfox\\)',
          family_replacement: 'Swiftfox',
          other: true,
        },
        {
          regex: '(Firefox)/(\\d+)\\.(\\d+)([ab]\\d+[a-z]*)? \\(Swiftfox\\)',
          family_replacement: 'Swiftfox',
          other: true,
        },
        {
          regex: 'rekonq',
          family_replacement: 'Rekonq',
          other: true,
        },
        {
          regex: '(conkeror|Conkeror)/(\\d+)\\.(\\d+)\\.?(\\d+)?',
          family_replacement: 'Conkeror',
          other: true,
        },
        {
          regex: '(konqueror)/(\\d+)\\.(\\d+)\\.(\\d+)',
          family_replacement: 'Konqueror',
          other: true,
        },
        {
          regex: '(WeTab)-Browser',
          family_replacement: 'WeTab',
          other: true,
        },
        {
          regex: '(Comodo_Dragon)/(\\d+)\\.(\\d+)\\.(\\d+)',
          family_replacement: 'Comodo Dragon',
          other: true,
        },
        {
          regex: '(YottaaMonitor)',
          family_replacement: 'Yottaa Monitor',
          other: true,
        },
        {
          regex: '(Kindle)/(\\d+)\\.(\\d+)',
          family_replacement: 'Kindle',
        },
        {
          regex: '(Symphony) (\\d+).(\\d+)',
          family_replacement: 'Symphony',
          other: true,
        },
        {
          regex: 'Minimo',
          family_replacement: 'Minimo',
          other: true,
        },
        {
          regex: '(Edge)/(\\d+)\\.(\\d+)',
          family_replacement: 'Edge',
        },
        {
          regex: '(CrMo)/(\\d+)\\.(\\d+)\\.(\\d+)\\.(\\d+)',
          family_replacement: 'Chrome Mobile',
        },
        {
          regex: '(CriOS)/(\\d+)\\.(\\d+)\\.(\\d+)\\.(\\d+)',
          family_replacement: 'Chrome Mobile iOS',
        },
        {
          regex: '(Chrome)/(\\d+)\\.(\\d+)\\.(\\d+)\\.(\\d+) Mobile',
          family_replacement: 'Chrome Mobile',
        },
        {
          regex: '(chromeframe)/(\\d+)\\.(\\d+)\\.(\\d+)',
          family_replacement: 'Chrome Frame',
        },
        {
          regex: '(UC Browser)(\\d+)\\.(\\d+)\\.(\\d+)',
          family_replacement: 'UC Browser',
          other: true,
        },
        {
          regex: '(SLP Browser)/(\\d+)\\.(\\d+)',
          family_replacement: 'Tizen Browser',
          other: true,
        },
        {
          regex: '(Epiphany)/(\\d+)\\.(\\d+).(\\d+)',
          family_replacement: 'Epiphany',
          other: true,
        },
        {
          regex: '(SE 2\\.X) MetaSr (\\d+)\\.(\\d+)',
          family_replacement: 'Sogou Explorer',
          other: true,
        },
        {
          regex: '(Pingdom.com_bot_version_)(\\d+)\\.(\\d+)',
          family_replacement: 'PingdomBot',
          other: true,
        },
        {
          regex: '(facebookexternalhit)/(\\d+)\\.(\\d+)',
          family_replacement: 'FacebookBot',
        },
        {
          regex: '(Twitterbot)/(\\d+)\\.(\\d+)',
          family_replacement: 'TwitterBot',
        },
        {
          regex:
            '(AdobeAIR|Chromium|FireWeb|Jasmine|ANTGalio|Midori|Fresco|Lobo|PaleMoon|Maxthon|Lynx|OmniWeb|Dillo|Camino|Demeter|Fluid|Fennec|Shiira|Sunrise|Chrome|Flock|Netscape|Lunascape|WebPilot|NetFront|Netfront|Konqueror|SeaMonkey|Kazehakase|Vienna|Iceape|Iceweasel|IceWeasel|Iron|K-Meleon|Sleipnir|Galeon|GranParadiso|Opera Mini|iCab|NetNewsWire|ThunderBrowse|Iron|Iris|UP\\.Browser|Bunjaloo|Google Earth|Raven for Mac)/(\\d+)\\.(\\d+)\\.(\\d+)',
        },
        {
          regex:
            '(Bolt|Jasmine|IceCat|Skyfire|Midori|Maxthon|Lynx|Arora|IBrowse|Dillo|Camino|Shiira|Fennec|Phoenix|Chrome|Flock|Netscape|Lunascape|Epiphany|WebPilot|Opera Mini|Opera|NetFront|Netfront|Konqueror|Googlebot|SeaMonkey|Kazehakase|Vienna|Iceape|Iceweasel|IceWeasel|Iron|K-Meleon|Sleipnir|Galeon|GranParadiso|iCab|NetNewsWire|Iron|Space Bison|Stainless|Orca|Dolfin|BOLT|Minimo|Tizen Browser|Polaris)/(\\d+)\\.(\\d+)',
        },
        {
          regex: '(iRider|Crazy Browser|SkipStone|iCab|Lunascape|Sleipnir|Maemo Browser) (\\d+)\\.(\\d+)\\.(\\d+)',
        },
        {
          regex: '(iCab|Lunascape|Opera|Android|Jasmine|Polaris|BREW) (\\d+)\\.(\\d+)\\.?(\\d+)?',
        },
        {
          regex: '(Android) Donut',
          v2_replacement: '2',
          v1_replacement: '1',
        },
        {
          regex: '(Android) Eclair',
          v2_replacement: '1',
          v1_replacement: '2',
        },
        {
          regex: '(Android) Froyo',
          v2_replacement: '2',
          v1_replacement: '2',
        },
        {
          regex: '(Android) Gingerbread',
          v2_replacement: '3',
          v1_replacement: '2',
        },
        {
          regex: '(Android) Honeycomb',
          v1_replacement: '3',
        },
        {
          regex: '(IEMobile)[ /](\\d+)\\.(\\d+)',
          family_replacement: 'IE Mobile',
        },
        {
          regex: '(MSIE) (\\d+)\\.(\\d+).*XBLWP7',
          family_replacement: 'IE Large Screen',
        },
        {
          regex: '(Firefox)/(\\d+)\\.(\\d+)\\.(\\d+)',
        },
        {
          regex: '(Firefox)/(\\d+)\\.(\\d+)(pre|[ab]\\d+[a-z]*)?',
        },
        {
          regex: '(Obigo)InternetBrowser',
          other: true,
        },
        {
          regex: '(Obigo)\\-Browser',
          other: true,
        },
        {
          regex: '(Obigo|OBIGO)[^\\d]*(\\d+)(?:.(\\d+))?',
          other: true,
        },
        {
          regex: '(MAXTHON|Maxthon) (\\d+)\\.(\\d+)',
          family_replacement: 'Maxthon',
          other: true,
        },
        {
          regex: '(Maxthon|MyIE2|Uzbl|Shiira)',
          v1_replacement: '0',
          other: true,
        },
        {
          regex: '(PLAYSTATION) (\\d+)',
          family_replacement: 'PlayStation',
          manufacturer: 'Sony',
        },
        {
          regex: '(PlayStation Portable)[^\\d]+(\\d+).(\\d+)',
          manufacturer: 'Sony',
        },
        {
          regex: '(BrowseX) \\((\\d+)\\.(\\d+)\\.(\\d+)',
          other: true,
        },
        {
          regex: '(POLARIS)/(\\d+)\\.(\\d+)',
          family_replacement: 'Polaris',
          other: true,
        },
        {
          regex: '(Embider)/(\\d+)\\.(\\d+)',
          family_replacement: 'Polaris',
          other: true,
        },
        {
          regex: '(BonEcho)/(\\d+)\\.(\\d+)\\.(\\d+)',
          family_replacement: 'Bon Echo',
          other: true,
        },
        {
          regex: '(iPod).+Version/(\\d+)\\.(\\d+)\\.(\\d+)',
          family_replacement: 'Mobile Safari',
          manufacturer: 'Apple',
        },
        {
          regex: '(iPod).*Version/(\\d+)\\.(\\d+)',
          family_replacement: 'Mobile Safari',
          manufacturer: 'Apple',
        },
        {
          regex: '(iPod)',
          family_replacement: 'Mobile Safari',
          manufacturer: 'Apple',
        },
        {
          regex: '(iPhone).*Version/(\\d+)\\.(\\d+)\\.(\\d+)',
          family_replacement: 'Mobile Safari',
          manufacturer: 'Apple',
        },
        {
          regex: '(iPhone).*Version/(\\d+)\\.(\\d+)',
          family_replacement: 'Mobile Safari',
          manufacturer: 'Apple',
        },
        {
          regex: '(iPhone)',
          family_replacement: 'Mobile Safari',
          manufacturer: 'Apple',
        },
        {
          regex: '(iPad).*Version/(\\d+)\\.(\\d+)\\.(\\d+)',
          family_replacement: 'Mobile Safari',
          tablet: true,
          manufacturer: 'Apple',
        },
        {
          regex: '(iPad).*Version/(\\d+)\\.(\\d+)',
          family_replacement: 'Mobile Safari',
          tablet: true,
          manufacturer: 'Apple',
        },
        {
          regex: '(iPad)',
          family_replacement: 'Mobile Safari',
          tablet: true,
          manufacturer: 'Apple',
        },
        {
          regex: '(AvantGo) (\\d+).(\\d+)',
          other: true,
        },
        {
          regex: '(Avant)',
          v1_replacement: '1',
          other: true,
        },
        {
          regex: '^(Nokia)',
          family_replacement: 'Nokia Services (WAP) Browser',
          manufacturer: 'Nokia',
        },
        {
          regex: '(NokiaBrowser)/(\\d+)\\.(\\d+).(\\d+)\\.(\\d+)',
          manufacturer: 'Nokia',
        },
        {
          regex: '(NokiaBrowser)/(\\d+)\\.(\\d+).(\\d+)',
          manufacturer: 'Nokia',
        },
        {
          regex: '(NokiaBrowser)/(\\d+)\\.(\\d+)',
          manufacturer: 'Nokia',
        },
        {
          regex: '(BrowserNG)/(\\d+)\\.(\\d+).(\\d+)',
          family_replacement: 'NokiaBrowser',
          manufacturer: 'Nokia',
        },
        {
          regex: '(Series60)/5\\.0',
          v2_replacement: '0',
          v1_replacement: '7',
          family_replacement: 'NokiaBrowser',
          manufacturer: 'Nokia',
        },
        {
          regex: '(Series60)/(\\d+)\\.(\\d+)',
          family_replacement: 'Nokia OSS Browser',
          manufacturer: 'Nokia',
        },
        {
          regex: '(S40OviBrowser)/(\\d+)\\.(\\d+)\\.(\\d+)\\.(\\d+)',
          family_replacement: 'Nokia Series 40 Ovi Browser',
          manufacturer: 'Nokia',
        },
        {
          regex: '(Nokia)[EN]?(\\d+)',
          manufacturer: 'Nokia',
        },
        {
          regex: '(PlayBook).+RIM Tablet OS (\\d+)\\.(\\d+)\\.(\\d+)',
          family_replacement: 'Blackberry WebKit',
          tablet: true,
          manufacturer: 'Nokia',
        },
        {
          regex: '(Black[bB]erry).+Version/(\\d+)\\.(\\d+)\\.(\\d+)',
          family_replacement: 'Blackberry WebKit',
          manufacturer: 'RIM',
        },
        {
          regex: '(Black[bB]erry)\\s?(\\d+)',
          family_replacement: 'Blackberry',
          manufacturer: 'RIM',
        },
        {
          regex: '(OmniWeb)/v(\\d+)\\.(\\d+)',
          other: true,
        },
        {
          regex: '(Blazer)/(\\d+)\\.(\\d+)',
          family_replacement: 'Palm Blazer',
          manufacturer: 'Palm',
        },
        {
          regex: '(Pre)/(\\d+)\\.(\\d+)',
          family_replacement: 'Palm Pre',
          manufacturer: 'Palm',
        },
        {
          regex: '(Links) \\((\\d+)\\.(\\d+)',
          other: true,
        },
        {
          regex: '(QtWeb) Internet Browser/(\\d+)\\.(\\d+)',
          other: true,
        },
        {
          regex: '(Silk)/(\\d+)\\.(\\d+)(?:\\.([0-9\\-]+))?',
          other: true,
          tablet: true,
        },
        {
          regex: '(AppleWebKit)/(\\d+)\\.?(\\d+)?\\+ .* Version/\\d+\\.\\d+.\\d+ Safari/',
          family_replacement: 'WebKit Nightly',
        },
        {
          regex: '(Version)/(\\d+)\\.(\\d+)(?:\\.(\\d+))?.*Safari/',
          family_replacement: 'Safari',
        },
        {
          regex: '(Safari)/\\d+',
        },
        {
          regex: '(OLPC)/Update(\\d+)\\.(\\d+)',
          other: true,
        },
        {
          regex: '(OLPC)/Update()\\.(\\d+)',
          v1_replacement: '0',
          other: true,
        },
        {
          regex: '(SEMC\\-Browser)/(\\d+)\\.(\\d+)',
          other: true,
        },
        {
          regex: '(Teleca)',
          family_replacement: 'Teleca Browser',
          other: true,
        },
        {
          regex: 'Trident(.*)rv.(\\d+)\\.(\\d+)',
          family_replacement: 'IE',
        },
        {
          regex: '(MSIE) (\\d+)\\.(\\d+)',
          family_replacement: 'IE',
        },
      ],
      os_parsers: [
        {
          regex: '(Android) (\\d+)\\.(\\d+)(?:[.\\-]([a-z0-9]+))?',
        },
        {
          regex: '(Android)\\-(\\d+)\\.(\\d+)(?:[.\\-]([a-z0-9]+))?',
        },
        {
          regex: '(Android) Donut',
          os_v2_replacement: '2',
          os_v1_replacement: '1',
        },
        {
          regex: '(Android) Eclair',
          os_v2_replacement: '1',
          os_v1_replacement: '2',
        },
        {
          regex: '(Android) Froyo',
          os_v2_replacement: '2',
          os_v1_replacement: '2',
        },
        {
          regex: '(Android) Gingerbread',
          os_v2_replacement: '3',
          os_v1_replacement: '2',
        },
        {
          regex: '(Android) Honeycomb',
          os_v1_replacement: '3',
        },
        {
          regex: '(Silk-Accelerated=[a-z]{4,5})',
          os_replacement: 'Android',
        },
        {
          regex: '(Windows Phone 6\\.5)',
        },
        {
          regex: '(Windows (?:NT 5\\.2|NT 5\\.1))',
          os_replacement: 'Windows XP',
        },
        {
          regex: '(XBLWP7)',
          os_replacement: 'Windows Phone OS',
        },
        {
          regex: '(Windows NT 6\\.1)',
          os_replacement: 'Windows 7',
        },
        {
          regex: '(Windows NT 6\\.0)',
          os_replacement: 'Windows Vista',
        },
        {
          regex:
            '(Windows 98|Windows XP|Windows ME|Windows 95|Windows CE|Windows 7|Windows NT 4\\.0|Windows Vista|Windows 2000)',
        },
        {
          regex: '(Windows NT 6\\.4|Windows NT 10\\.0)',
          os_replacement: 'Windows 10',
        },
        {
          regex: '(Windows NT 6\\.2)',
          os_replacement: 'Windows 8',
        },
        {
          regex: '(Windows Phone 8)',
          os_replacement: 'Windows Phone 8',
        },
        {
          regex: '(Windows NT 5\\.0)',
          os_replacement: 'Windows 2000',
        },
        {
          regex: '(Windows Phone OS) (\\d+)\\.(\\d+)',
        },
        {
          regex: '(Windows ?Mobile)',
          os_replacement: 'Windows Mobile',
        },
        {
          regex: '(WinNT4.0)',
          os_replacement: 'Windows NT 4.0',
        },
        {
          regex: '(Win98)',
          os_replacement: 'Windows 98',
        },
        {
          regex: '(Tizen)/(\\d+)\\.(\\d+)',
          other: true,
        },
        {
          regex: '(Mac OS X) (\\d+)[_.](\\d+)(?:[_.](\\d+))?',
          manufacturer: 'Apple',
        },
        {
          regex: '(?:PPC|Intel) (Mac OS X)',
          manufacturer: 'Apple',
        },
        {
          regex: '(CPU OS|iPhone OS) (\\d+)_(\\d+)(?:_(\\d+))?',
          os_replacement: 'iOS',
          manufacturer: 'Apple',
        },
        {
          regex: '(iPhone|iPad|iPod); Opera',
          os_replacement: 'iOS',
          manufacturer: 'Apple',
        },
        {
          regex: '(iPad); Opera',
          tablet: true,
          manufacturer: 'Apple',
        },
        {
          regex: '(iPhone|iPad|iPod).*Mac OS X.*Version/(\\d+)\\.(\\d+)',
          os_replacement: 'iOS',
          manufacturer: 'Apple',
        },
        {
          regex: '(CrOS) [a-z0-9_]+ (\\d+)\\.(\\d+)(?:\\.(\\d+))?',
          os_replacement: 'Chrome OS',
        },
        {
          regex: '(Debian)-(\\d+)\\.(\\d+)\\.(\\d+)(?:\\.(\\d+))?',
          other: true,
        },
        {
          regex: '(Linux Mint)(?:/(\\d+))?',
          other: true,
        },
        {
          regex: '(Mandriva)(?: Linux)?/(\\d+)\\.(\\d+)\\.(\\d+)(?:\\.(\\d+))?',
          other: true,
        },
        {
          regex: '(Symbian[Oo][Ss])/(\\d+)\\.(\\d+)',
          os_replacement: 'Symbian OS',
        },
        {
          regex: '(Symbian/3).+NokiaBrowser/7\\.3',
          os_replacement: 'Symbian^3 Anna',
        },
        {
          regex: '(Symbian/3).+NokiaBrowser/7\\.4',
          os_replacement: 'Symbian^3 Belle',
        },
        {
          regex: '(Symbian/3)',
          os_replacement: 'Symbian^3',
        },
        {
          regex: '(Series 60|SymbOS|S60)',
          os_replacement: 'Symbian OS',
        },
        {
          regex: '(MeeGo)',
          other: true,
        },
        {
          regex: 'Symbian [Oo][Ss]',
          os_replacement: 'Symbian OS',
        },
        {
          regex: '(Black[Bb]erry)[0-9a-z]+/(\\d+)\\.(\\d+)\\.(\\d+)(?:\\.(\\d+))?',
          os_replacement: 'BlackBerry OS',
          manufacturer: 'RIM',
        },
        {
          regex: '(Black[Bb]erry).+Version/(\\d+)\\.(\\d+)\\.(\\d+)(?:\\.(\\d+))?',
          os_replacement: 'BlackBerry OS',
          manufacturer: 'RIM',
        },
        {
          regex: '(RIM Tablet OS) (\\d+)\\.(\\d+)\\.(\\d+)',
          os_replacement: 'BlackBerry Tablet OS',
          tablet: true,
          manufacturer: 'RIM',
        },
        {
          regex: '(Play[Bb]ook)',
          os_replacement: 'BlackBerry Tablet OS',
          tablet: true,
          manufacturer: 'RIM',
        },
        {
          regex: '(Black[Bb]erry)',
          os_replacement: 'Blackberry OS',
          manufacturer: 'RIM',
        },
        {
          regex: '(webOS|hpwOS)/(\\d+)\\.(\\d+)(?:\\.(\\d+))?',
          os_replacement: 'webOS',
        },
        {
          regex: '(SUSE|Fedora|Red Hat|PCLinuxOS)/(\\d+)\\.(\\d+)\\.(\\d+)\\.(\\d+)',
          other: true,
        },
        {
          regex: '(SUSE|Fedora|Red Hat|Puppy|PCLinuxOS|CentOS)/(\\d+)\\.(\\d+)\\.(\\d+)',
          other: true,
        },
        {
          regex: '(Ubuntu|Kindle|Bada|Lubuntu|BackTrack|Red Hat|Slackware)/(\\d+)\\.(\\d+)',
        },
        {
          regex: '(Windows|OpenBSD|FreeBSD|NetBSD|Ubuntu|Kubuntu|Android|Arch Linux|CentOS|WeTab|Slackware)',
        },
        {
          regex: '(Linux|BSD)',
          other: true,
        },
      ],
      mobile_os_families: ['Windows Phone 6.5', 'Windows CE', 'Symbian OS'],
      device_parsers: [
        {
          regex: 'HTC ([A-Z][a-z0-9]+) Build',
          device_replacement: 'HTC $1',
          manufacturer: 'HTC',
        },
        {
          regex: 'HTC ([A-Z][a-z0-9 ]+) \\d+\\.\\d+\\.\\d+\\.\\d+',
          device_replacement: 'HTC $1',
          manufacturer: 'HTC',
        },
        {
          regex: 'HTC_Touch_([A-Za-z0-9]+)',
          device_replacement: 'HTC Touch ($1)',
          manufacturer: 'HTC',
        },
        {
          regex: 'USCCHTC(\\d+)',
          device_replacement: 'HTC $1 (US Cellular)',
          manufacturer: 'HTC',
        },
        {
          regex: 'Sprint APA(9292)',
          device_replacement: 'HTC $1 (Sprint)',
          manufacturer: 'HTC',
        },
        {
          regex: 'HTC ([A-Za-z0-9]+ [A-Z])',
          device_replacement: 'HTC $1',
          manufacturer: 'HTC',
        },
        {
          regex: 'HTC-([A-Za-z0-9]+)',
          device_replacement: 'HTC $1',
          manufacturer: 'HTC',
        },
        {
          regex: 'HTC_([A-Za-z0-9]+)',
          device_replacement: 'HTC $1',
          manufacturer: 'HTC',
        },
        {
          regex: 'HTC ([A-Za-z0-9]+)',
          device_replacement: 'HTC $1',
          manufacturer: 'HTC',
        },
        {
          regex: '(ADR[A-Za-z0-9]+)',
          device_replacement: 'HTC $1',
          manufacturer: 'HTC',
        },
        {
          regex: '(HTC)',
          manufacturer: 'HTC',
        },
        {
          regex: 'SonyEricsson([A-Za-z0-9]+)/',
          device_replacement: 'Ericsson $1',
          other: true,
          manufacturer: 'Sony',
        },
        {
          regex: 'Android[\\- ][\\d]+\\.[\\d]+\\; [A-Za-z]{2}\\-[A-Za-z]{2}\\; WOWMobile (.+) Build',
        },
        {
          regex: 'Android[\\- ][\\d]+\\.[\\d]+\\.[\\d]+; [A-Za-z]{2}\\-[A-Za-z]{2}\\; (.+) Build',
        },
        {
          regex: 'Android[\\- ][\\d]+\\.[\\d]+\\-update1\\; [A-Za-z]{2}\\-[A-Za-z]{2}\\; (.+) Build',
        },
        {
          regex: 'Android[\\- ][\\d]+\\.[\\d]+\\; [A-Za-z]{2}\\-[A-Za-z]{2}\\; (.+) Build',
        },
        {
          regex: 'Android[\\- ][\\d]+\\.[\\d]+\\.[\\d]+; (.+) Build',
        },
        {
          regex: 'NokiaN([0-9]+)',
          device_replacement: 'Nokia N$1',
          manufacturer: 'Nokia',
        },
        {
          regex: 'Nokia([A-Za-z0-9\\v-]+)',
          device_replacement: 'Nokia $1',
          manufacturer: 'Nokia',
        },
        {
          regex: 'NOKIA ([A-Za-z0-9\\-]+)',
          device_replacement: 'Nokia $1',
          manufacturer: 'Nokia',
        },
        {
          regex: 'Nokia ([A-Za-z0-9\\-]+)',
          device_replacement: 'Nokia $1',
          manufacturer: 'Nokia',
        },
        {
          regex: 'Lumia ([A-Za-z0-9\\-]+)',
          device_replacement: 'Lumia $1',
          manufacturer: 'Nokia',
        },
        {
          regex: 'Symbian',
          device_replacement: 'Nokia',
          manufacturer: 'Nokia',
        },
        {
          regex: '(PlayBook).+RIM Tablet OS',
          device_replacement: 'Blackberry Playbook',
          tablet: true,
          manufacturer: 'RIM',
        },
        {
          regex: '(Black[Bb]erry [0-9]+);',
          manufacturer: 'RIM',
        },
        {
          regex: 'Black[Bb]erry([0-9]+)',
          device_replacement: 'BlackBerry $1',
          manufacturer: 'RIM',
        },
        {
          regex: '(Pre)/(\\d+)\\.(\\d+)',
          device_replacement: 'Palm Pre',
          manufacturer: 'Palm',
        },
        {
          regex: '(Pixi)/(\\d+)\\.(\\d+)',
          device_replacement: 'Palm Pixi',
          manufacturer: 'Palm',
        },
        {
          regex: '(Touchpad)/(\\d+)\\.(\\d+)',
          device_replacement: 'HP Touchpad',
          manufacturer: 'HP',
        },
        {
          regex: 'HPiPAQ([A-Za-z0-9]+)/(\\d+).(\\d+)',
          device_replacement: 'HP iPAQ $1',
          manufacturer: 'HP',
        },
        {
          regex: 'Palm([A-Za-z0-9]+)',
          device_replacement: 'Palm $1',
          manufacturer: 'Palm',
        },
        {
          regex: 'Treo([A-Za-z0-9]+)',
          device_replacement: 'Palm Treo $1',
          manufacturer: 'Palm',
        },
        {
          regex: 'webOS.*(P160UNA)/(\\d+).(\\d+)',
          device_replacement: 'HP Veer',
          manufacturer: 'HP',
        },
        {
          regex: '(Kindle Fire)',
          manufacturer: 'Amazon',
        },
        {
          regex: '(Kindle)',
          manufacturer: 'Amazon',
        },
        {
          regex: '(Silk)/(\\d+)\\.(\\d+)(?:\\.([0-9\\-]+))?',
          device_replacement: 'Kindle Fire',
          tablet: true,
          manufacturer: 'Amazon',
        },
        {
          regex: '(iPad) Simulator;',
          manufacturer: 'Apple',
        },
        {
          regex: '(iPad);',
          manufacturer: 'Apple',
        },
        {
          regex: '(iPod);',
          manufacturer: 'Apple',
        },
        {
          regex: '(iPhone) Simulator;',
          manufacturer: 'Apple',
        },
        {
          regex: '(iPhone);',
          manufacturer: 'Apple',
        },
        {
          regex: 'Nexus\\ ([A-Za-z0-9\\-]+)',
          device_replacement: 'Nexus $1',
        },
        {
          regex: 'acer_([A-Za-z0-9]+)_',
          device_replacement: 'Acer $1',
          manufacturer: 'Acer',
        },
        {
          regex: 'acer_([A-Za-z0-9]+)_',
          device_replacement: 'Acer $1',
          manufacturer: 'Acer',
        },
        {
          regex: 'Amoi\\-([A-Za-z0-9]+)',
          device_replacement: 'Amoi $1',
          other: true,
          manufacturer: 'Amoi',
        },
        {
          regex: 'AMOI\\-([A-Za-z0-9]+)',
          device_replacement: 'Amoi $1',
          other: true,
          manufacturer: 'Amoi',
        },
        {
          regex: 'Asus\\-([A-Za-z0-9]+)',
          device_replacement: 'Asus $1',
          manufacturer: 'Asus',
        },
        {
          regex: 'ASUS\\-([A-Za-z0-9]+)',
          device_replacement: 'Asus $1',
          manufacturer: 'Asus',
        },
        {
          regex: 'BIRD\\-([A-Za-z0-9]+)',
          device_replacement: 'Bird $1',
          other: true,
        },
        {
          regex: 'BIRD\\.([A-Za-z0-9]+)',
          device_replacement: 'Bird $1',
          other: true,
        },
        {
          regex: 'BIRD ([A-Za-z0-9]+)',
          device_replacement: 'Bird $1',
          other: true,
        },
        {
          regex: 'Dell ([A-Za-z0-9]+)',
          device_replacement: 'Dell $1',
          manufacturer: 'Dell',
        },
        {
          regex: 'DoCoMo/2\\.0 ([A-Za-z0-9]+)',
          device_replacement: 'DoCoMo $1',
          other: true,
        },
        {
          regex: '([A-Za-z0-9]+)\\_W\\;FOMA',
          device_replacement: 'DoCoMo $1',
          other: true,
        },
        {
          regex: '([A-Za-z0-9]+)\\;FOMA',
          device_replacement: 'DoCoMo $1',
          other: true,
        },
        {
          regex: 'vodafone([A-Za-z0-9]+)',
          device_replacement: 'Huawei Vodafone $1',
          other: true,
        },
        {
          regex: 'i\\-mate ([A-Za-z0-9]+)',
          device_replacement: 'i-mate $1',
          other: true,
        },
        {
          regex: 'Kyocera\\-([A-Za-z0-9]+)',
          device_replacement: 'Kyocera $1',
          other: true,
        },
        {
          regex: 'KWC\\-([A-Za-z0-9]+)',
          device_replacement: 'Kyocera $1',
          other: true,
        },
        {
          regex: 'Lenovo\\-([A-Za-z0-9]+)',
          device_replacement: 'Lenovo $1',
          manufacturer: 'Lenovo',
        },
        {
          regex: 'Lenovo\\_([A-Za-z0-9]+)',
          device_replacement: 'Lenovo $1',
          manufacturer: 'Levovo',
        },
        {
          regex: 'LG/([A-Za-z0-9]+)',
          device_replacement: 'LG $1',
          manufacturer: 'LG',
        },
        {
          regex: 'LG-LG([A-Za-z0-9]+)',
          device_replacement: 'LG $1',
          manufacturer: 'LG',
        },
        {
          regex: 'LGE-LG([A-Za-z0-9]+)',
          device_replacement: 'LG $1',
          manufacturer: 'LG',
        },
        {
          regex: 'LGE VX([A-Za-z0-9]+)',
          device_replacement: 'LG $1',
          manufacturer: 'LG',
        },
        {
          regex: 'LG ([A-Za-z0-9]+)',
          device_replacement: 'LG $1',
          manufacturer: 'LG',
        },
        {
          regex: 'LGE LG\\-AX([A-Za-z0-9]+)',
          device_replacement: 'LG $1',
          manufacturer: 'LG',
        },
        {
          regex: 'LG\\-([A-Za-z0-9]+)',
          device_replacement: 'LG $1',
          manufacturer: 'LG',
        },
        {
          regex: 'LGE\\-([A-Za-z0-9]+)',
          device_replacement: 'LG $1',
          manufacturer: 'LG',
        },
        {
          regex: 'LG([A-Za-z0-9]+)',
          device_replacement: 'LG $1',
          manufacturer: 'LG',
        },
        {
          regex: '(KIN)\\.One (\\d+)\\.(\\d+)',
          device_replacement: 'Microsoft $1',
        },
        {
          regex: '(KIN)\\.Two (\\d+)\\.(\\d+)',
          device_replacement: 'Microsoft $1',
        },
        {
          regex: '(Motorola)\\-([A-Za-z0-9]+)',
          manufacturer: 'Motorola',
        },
        {
          regex: 'MOTO\\-([A-Za-z0-9]+)',
          device_replacement: 'Motorola $1',
          manufacturer: 'Motorola',
        },
        {
          regex: 'MOT\\-([A-Za-z0-9]+)',
          device_replacement: 'Motorola $1',
          manufacturer: 'Motorola',
        },
        {
          regex: 'Philips([A-Za-z0-9]+)',
          device_replacement: 'Philips $1',
          manufacturer: 'Philips',
        },
        {
          regex: 'Philips ([A-Za-z0-9]+)',
          device_replacement: 'Philips $1',
          manufacturer: 'Philips',
        },
        {
          regex: 'SAMSUNG-([A-Za-z0-9\\-]+)',
          device_replacement: 'Samsung $1',
          manufacturer: 'Samsung',
        },
        {
          regex: 'SAMSUNG\\; ([A-Za-z0-9\\-]+)',
          device_replacement: 'Samsung $1',
          manufacturer: 'Samsung',
        },
        {
          regex: 'Softbank/1\\.0/([A-Za-z0-9]+)',
          device_replacement: 'Softbank $1',
          other: true,
        },
        {
          regex: 'Softbank/2\\.0/([A-Za-z0-9]+)',
          device_replacement: 'Softbank $1',
          other: true,
        },
        {
          regex:
            '(hiptop|avantgo|plucker|xiino|blazer|elaine|up.browser|up.link|mmp|smartphone|midp|wap|vodafone|o2|pocket|mobile|pda)',
          device_replacement: 'Generic Smartphone',
        },
        {
          regex:
            '^(1207|3gso|4thp|501i|502i|503i|504i|505i|506i|6310|6590|770s|802s|a wa|acer|acs\\-|airn|alav|asus|attw|au\\-m|aur |aus |abac|acoo|aiko|alco|alca|amoi|anex|anny|anyw|aptu|arch|argo|bell|bird|bw\\-n|bw\\-u|beck|benq|bilb|blac|c55/|cdm\\-|chtm|capi|comp|cond|craw|dall|dbte|dc\\-s|dica|ds\\-d|ds12|dait|devi|dmob|doco|dopo|el49|erk0|esl8|ez40|ez60|ez70|ezos|ezze|elai|emul|eric|ezwa|fake|fly\\-|fly\\_|g\\-mo|g1 u|g560|gf\\-5|grun|gene|go.w|good|grad|hcit|hd\\-m|hd\\-p|hd\\-t|hei\\-|hp i|hpip|hs\\-c|htc |htc\\-|htca|htcg)',
          device_replacement: 'Generic Feature Phone',
        },
        {
          regex:
            '^(htcp|htcs|htct|htc\\_|haie|hita|huaw|hutc|i\\-20|i\\-go|i\\-ma|i230|iac|iac\\-|iac/|ig01|im1k|inno|iris|jata|java|kddi|kgt|kgt/|kpt |kwc\\-|klon|lexi|lg g|lg\\-a|lg\\-b|lg\\-c|lg\\-d|lg\\-f|lg\\-g|lg\\-k|lg\\-l|lg\\-m|lg\\-o|lg\\-p|lg\\-s|lg\\-t|lg\\-u|lg\\-w|lg/k|lg/l|lg/u|lg50|lg54|lge\\-|lge/|lynx|leno|m1\\-w|m3ga|m50/|maui|mc01|mc21|mcca|medi|meri|mio8|mioa|mo01|mo02|mode|modo|mot |mot\\-|mt50|mtp1|mtv |mate|maxo|merc|mits|mobi|motv|mozz|n100|n101|n102|n202|n203|n300|n302|n500|n502|n505|n700|n701|n710|nec\\-|nem\\-|newg|neon)',
          device_replacement: 'Generic Feature Phone',
        },
        {
          regex:
            '^(netf|noki|nzph|o2 x|o2\\-x|opwv|owg1|opti|oran|ot\\-s|p800|pand|pg\\-1|pg\\-2|pg\\-3|pg\\-6|pg\\-8|pg\\-c|pg13|phil|pn\\-2|pt\\-g|palm|pana|pire|pock|pose|psio|qa\\-a|qc\\-2|qc\\-3|qc\\-5|qc\\-7|qc07|qc12|qc21|qc32|qc60|qci\\-|qwap|qtek|r380|r600|raks|rim9|rove|s55/|sage|sams|sc01|sch\\-|scp\\-|sdk/|se47|sec\\-|sec0|sec1|semc|sgh\\-|shar|sie\\-|sk\\-0|sl45|slid|smb3|smt5|sp01|sph\\-|spv |spv\\-|sy01|samm|sany|sava|scoo|send|siem|smar|smit|soft|sony|t\\-mo|t218|t250|t600|t610|t618|tcl\\-|tdg\\-|telm|tim\\-|ts70|tsm\\-|tsm3|tsm5|tx\\-9|tagt)',
          device_replacement: 'Generic Feature Phone',
        },
        {
          regex:
            '^(talk|teli|topl|tosh|up.b|upg1|utst|v400|v750|veri|vk\\-v|vk40|vk50|vk52|vk53|vm40|vx98|virg|vite|voda|vulc|w3c |w3c\\-|wapj|wapp|wapu|wapm|wig |wapi|wapr|wapv|wapy|wapa|waps|wapt|winc|winw|wonu|x700|xda2|xdag|yas\\-|your|zte\\-|zeto|aste|audi|avan|blaz|brew|brvw|bumb|ccwa|cell|cldc|cmd\\-|dang|eml2|fetc|hipt|http|ibro|idea|ikom|ipaq|jbro|jemu|jigs|keji|kyoc|kyok|libw|m\\-cr|midp|mmef|moto|mwbp|mywa|newt|nok6|o2im|pant|pdxg|play|pluc|port|prox|rozo|sama|seri|smal|symb|treo|upsi|vx52|vx53|vx60|vx61|vx70|vx80|vx81|vx83|vx85|wap\\-|webc|whit|wmlb|xda\\-|xda\\_)',
          device_replacement: 'Generic Feature Phone',
        },
        {
          regex:
            '(bot|borg|google(^tv)|yahoo|slurp|msnbot|msrbot|openbot|archiver|netresearch|lycos|scooter|altavista|teoma|gigabot|baiduspider|blitzbot|oegp|charlotte|furlbot|http%20client|polybot|htdig|ichiro|mogimogi|larbin|pompos|scrubby|searchsight|seekbot|semanticdiscovery|silk|snappy|speedy|spider|voila|vortex|voyager|zao|zeal|fast\\-webcrawler|converacrawler|dataparksearch|findlinks)',
          device_replacement: 'Spider',
        },
      ],
      mobile_browser_families: [
        'Firefox Mobile',
        'Opera Mobile',
        'Opera Mini',
        'Mobile Safari',
        'webOS',
        'IE Mobile',
        'Playstation Portable',
        'Nokia',
        'Blackberry',
        'Palm',
        'Silk',
        'Android',
        'Maemo',
        'Obigo',
        'Netfront',
        'AvantGo',
        'Teleca',
        'SEMC-Browser',
        'Bolt',
        'Iris',
        'UP.Browser',
        'Symphony',
        'Minimo',
        'Bunjaloo',
        'Jasmine',
        'Dolfin',
        'Polaris',
        'BREW',
        'Chrome Mobile',
        'Chrome Mobile iOS',
        'UC Browser',
        'Tizen Browser',
      ],
    };
    // Parsers
    _this.parsers = [
      'device_parsers',
      'browser_parsers',
      'os_parsers',
      'mobile_os_families',
      'mobile_browser_families',
    ];
    // Types
    _this.types = ['browser', 'os', 'device'];
    // Regular Expressions
    _this.regexes =
      regexes ||
      (function () {
        var results = {};
        _this.parsers.map(function (parser) {
          results[parser] = [];
        });
        return results;
      })();
    // Families
    _this.families = (function () {
      var results = {};
      _this.types.map(function (type) {
        results[type] = [];
      });
      return results;
    })();
    // Utility Variables
    var ArrayProto = Array.prototype,
      ObjProto = Object.prototype,
      FuncProto = Function.prototype,
      nativeForEach = ArrayProto.forEach,
      nativeIndexOf = ArrayProto.indexOf;
    // Find Utility
    var find = function (ua, obj) {
      var ret = {};
      for (var i = 0; i < obj.length; i++) {
        ret = obj[i](ua);
        if (ret) {
          break;
        }
      }
      return ret;
    };
    // Remove Utility
    var remove = function (arr, props) {
      each(arr, function (obj) {
        each(props, function (prop) {
          delete obj[prop];
        });
      });
    };
    // Contains Utility
    var contains = function (obj, target) {
      var found = false;
      if (obj == null) return found;
      if (nativeIndexOf && obj.indexOf === nativeIndexOf) return obj.indexOf(target) != -1;
      found = any(obj, function (value) {
        return value === target;
      });
      return found;
    };
    // Each Utility
    var forEach = function (obj, iterator, context) {
      if (obj == null) return;
      if (nativeForEach && obj.forEach === nativeForEach) {
        obj.forEach(iterator, context);
      } else if (obj.length === +obj.length) {
        for (var i = 0, l = obj.length; i < l; i++) {
          iterator.call(context, obj[i], i, obj);
        }
      } else {
        for (var key in obj) {
          if (_.has(obj, key)) {
            iterator.call(context, obj[key], key, obj);
          }
        }
      }
    };
    var each = forEach;
    // Extend Utiltiy
    var extend = function (obj) {
      each(slice.call(arguments, 1), function (source) {
        for (var prop in source) {
          obj[prop] = source[prop];
        }
      });
      return obj;
    };
    // Check String Utility
    var check = function (str) {
      return !!(str && typeof str != 'undefined' && str != null);
    };
    // To Version String Utility
    var toVersionString = function (obj) {
      var output = '';
      obj = obj || {};
      if (check(obj)) {
        if (check(obj.major)) {
          output += obj.major;
          if (check(obj.minor)) {
            output += '.' + obj.minor;
            if (check(obj.patch)) {
              output += '.' + obj.patch;
            }
          }
        }
      }
      return output;
    };
    // To String Utility
    var toString = function (obj) {
      obj = obj || {};
      var suffix = toVersionString(obj);
      if (suffix) suffix = ' ' + suffix;
      return obj && check(obj.family) ? obj.family + suffix : '';
    };
    // Parse User-Agent String
    _this.parse = function (ua) {
      // Parsers Utility
      var parsers = function (type) {
        return _this.regexes[type + '_parsers'].map(function (obj) {
          var regexp = new RegExp(obj.regex),
            rep = obj[(type === 'browser' ? 'family' : type) + '_replacement'],
            major_rep = obj.major_version_replacement;
          function parser(ua) {
            var m = ua.match(regexp);
            if (!m) return null;
            var ret = {};
            ret.family = (rep ? rep.replace('$1', m[1]) : m[1]) || 'other';
            ret.major = parseInt(major_rep ? major_rep : m[2]) || null;
            ret.minor = m[3] ? parseInt(m[3]) : null;
            ret.patch = m[4] ? parseInt(m[4]) : null;
            ret.tablet = obj.tablet;
            ret.man = obj.manufacturer || null;
            return ret;
          }
          return parser;
        });
      };
      // User Agent
      var UserAgent = function () {};
      // Browsers Parsed
      var browser_parsers = parsers('browser');
      // Operating Systems Parsed
      var os_parsers = parsers('os');
      // Devices Parsed
      var device_parsers = parsers('device');
      // Set Agent
      var a = new UserAgent();
      // Remember the original user agent string
      a.source = ua;
      // Set Browser
      a.browser = find(ua, browser_parsers);
      if (check(a.browser)) {
        a.browser.name = toString(a.browser);
        a.browser.version = toVersionString(a.browser);
      } else {
        a.browser = {};
      }
      // Set OS
      a.os = find(ua, os_parsers);
      if (check(a.os)) {
        a.os.name = toString(a.os);
        a.os.version = toVersionString(a.os);
      } else {
        a.os = {};
      }
      // Set Device
      a.device = find(ua, device_parsers);
      if (check(a.device)) {
        a.device.name = toString(a.device);
        a.device.version = toVersionString(a.device);
      } else {
        a.device = {
          tablet: false,
          family: 'Other',
        };
      }
      // Determine Device Type
      var mobile_agents = {};
      var mobile_browser_families = _this.regexes.mobile_browser_families.map(function (str) {
        mobile_agents[str] = true;
      });
      var mobile_os_families = _this.regexes.mobile_os_families.map(function (str) {
        mobile_agents[str] = true;
      });
      // Is Spider
      if (a.browser.family === 'Spider') {
        a.device.type = 'Spider';
      } else if (a.browser.tablet || a.os.tablet || a.device.tablet) {
        a.device.type = 'Tablet';
      } else if (mobile_agents.hasOwnProperty(a.browser.family)) {
        a.device.type = 'Mobile';
      } else {
        a.device.type = 'Desktop';
      }
      // Determine Device Manufacturer
      a.device.manufacturer = a.browser.man || a.os.man || a.device.man || null;
      // Cleanup Objects
      remove([a.browser, a.os, a.device], ['tablet', 'man']);
      // Return Agent
      return a;
    };
    // Return context
    return _this;
  })());
  // Export the Underscore object for **Node.js** and **"CommonJS"**,
  // backwards-compatibility for the old `require()` API. If we're not
  // CommonJS, add `_` to the global object via a string identifier
  // the Closure Compiler "advanced" mode. Registration as an AMD
  // via define() happens at the end of this file
  if (typeof exports !== 'undefined') {
    if (typeof module !== 'undefined' && module.exports) {
      exports = module.exports = detect;
    }
    exports.detect = detect;
  } else {
    root['detect'] = detect;
  }
  // AMD define happens at the end for compatibility with AMD
  // that don't enforce next-turn semantics on modules
  if (typeof define === 'function' && define.amd) {
    define(function (require) {
      return detect;
    });
  }
})(window);
