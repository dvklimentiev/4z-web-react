import { htmlspecialchars } from "@/helpers/utils/index.js";

HTMLElement.prototype.clear = function() {
	Array.from(this.children).forEach(el=>el.remove())
}
HTMLElement.prototype.addSubView = function(view){
	this.appendChild(view.element)
}
String.prototype.isMail = function(){
return Boolean(this.match(/^[-._a-z0-9]+@(?:[a-z0-9][-a-z0-9]+\.)+[a-z]{2,6}$/i));
};
String.prototype.isURL = function(){
return Boolean(this.match(/((([a-z]{3,9}:(?:\/\/)?)(?:[\-;:&=\+\$,\w]+@)?[a-z0-9\.\-]+|(?:www\.|[\-;:&=\+\$,\w]+@)[a-z0-9\.\-]+)((?:\/[\+~%\/\.\w\-_]*)?\??(?:[\-\+=&;%@\.\w_]*)#?(?:[\.\!\/\\\w]*))?)/i));
};
String.prototype.isPhone = function(){
return Boolean(this.match(/^((8|\+7)[\- ]?)?(\(?\d{3}\)?[\- ]?)?[\d\- ]{7,10}$/));
};
String.prototype.refinePhone = function(){
	return this.replace(/(\-|\(|\)|\s)/g, "").replace(/(^\8)/, "+7");
}
String.prototype.isColor = function(){
	return Boolean(this.match(/^#[0-9a-f]{6}$/i))
}
Array.prototype.diff = function(a) {
	return this.filter(function(i) {return a.indexOf(i) < 0;});
}
Array.prototype.removeFirst = function(item) {
	var index = this.indexOf(item)
if (~index) this.splice(index, 1)
return this
}
/**
* Функция фильтрует объект согласно заданному условию. 
* @param {Object} obj 
* @param {Function} predicate 
*/
Object.filter = function(obj,predicate) {
	let result = {}, key
	for (key in obj) {
			if (obj.hasOwnProperty(key) && predicate(obj[key])) result[key] = obj[key]
	}
	return result
}
Date.prototype.toMySQLFormat = function() {
function twoDigits(d) {
	if(0 <= d && d < 10) return "0" + d.toString();
	if(-10 < d && d < 0) return "-0" + (-1*d).toString();
	return d.toString();
};
return this.getUTCFullYear() + "-" + twoDigits(1 + this.getUTCMonth()) + "-" + twoDigits(this.getUTCDate()) + " " + twoDigits(this.getUTCHours()) + ":" + twoDigits(this.getUTCMinutes()) + ":" + twoDigits(this.getUTCSeconds());
}
String.prototype.toBool = function() {
	let regex=/^\s*(true|1|on)\s*$/i
		return regex.test(this);
}
String.prototype.inQuotes = function() {
	let regex=/"(\\.|[^"\\])*"/i
	return this.match(regex)
}
Number.prototype.toBool = function() {
	return Boolean(this);
};
/**
* Функция убирает все пробелы в начале и в конце строки помимо этого заменяет 
* несколько подряд идущих пробелов внутри строки на один пробел
*/
String.prototype.trimMiddle=function() {
var r=/\s\s+/g;
return this.trim().replace(r,' ');
};
/**
* Функция убирает все пробелы в строке 
*/
String.prototype.trimAll=function() {
var r=/\s+/g;
return this.replace(r,'');
};
/**
* Функция Первые буквы имени и отчества или имени и фамилии
*/
String.prototype.initials = function() {
	let names = htmlspecialchars(this).split(' '),
			initials = names[0].substring(0, 1).toUpperCase();
	if (names.length > 1) {
			initials += names[names.length - 1].substring(0, 1).toUpperCase();
	};
	return initials;
};
Number.prototype.encodeToken = function() {
	return this.toString().encodeToken()
}
String.prototype.encodeToken = function() {
	return (parseInt(this) ^ 0xfefe).toString(16)
}
String.prototype.decodeToken = function() {
	return (parseInt(this, 16) ^ 0xfefe)
}
/**
* Функция преобразования числа в сумму прописью для чисел от 0 до 999 триллионов. 
* @param {String} c Валюта - необязательный параметр. Одно из значений: RUB,USD,EUR (по умолчанию RUB)
*/
Number.prototype.toPhrase=function(c) {
let x = this.toFixed(2);
if (x<0 || x>999999999999999.99) return false;

let currency='RUB';
if (typeof(c)=='string')
	currency=c.trimAll().toUpperCase();

if (currency=='RUR') currency='RUB';
if (currency!='RUB' && currency!='USD' && currency!='EUR')
	return false;

let groups=new Array();
		groups[0]=new Array();
		groups[1]=new Array();
		groups[2]=new Array();
		groups[3]=new Array();
		groups[4]=new Array();

			groups[9]=new Array();
		
		groups[0][-1]		=		{'RUB': 'рублей', 'USD': 'долларов США', 'EUR': 'евро'};
		groups[0][1]		=		{'RUB': 'рубль', 'USD': 'доллар США', 'EUR': 'евро'};
		groups[0][2]		=		{'RUB': 'рубля', 'USD': 'доллара США', 'EUR': 'евро'};
		groups[0][3]		=		{'RUB': 'рубля', 'USD': 'доллара США', 'EUR': 'евро'};
		groups[0][4]		=		{'RUB': 'рубля', 'USD': 'доллара США', 'EUR': 'евро'};

		groups[1][-1]='тысяч';
		groups[1][1]='тысяча';
		groups[1][2]='тысячи';
		groups[1][3]='тысячи';
		groups[1][4]='тысячи';

		groups[2][-1]='миллионов';
		groups[2][1]='миллион';
		groups[2][2]='миллиона';
		groups[2][3]='миллиона';
		groups[2][4]='миллиона';
		
		groups[3][-1]='миллиардов';
		groups[3][1]='миллиард';
		groups[3][2]='миллиарда';
		groups[3][3]='миллиарда';
		groups[3][4]='миллиарда';
		
		groups[4][-1]='триллионов';
		groups[4][1]='триллион';
		groups[4][2]='триллиона';
		groups[4][3]='триллиона';
		groups[4][4]='триллиона';

		groups[9][-1]={'RUB': 'коп.', 'USD': 'центов', 'EUR': 'центов'};
		groups[9][1]={'RUB': 'коп.', 'USD': 'цент', 'EUR': 'цент'};
		groups[9][2]={'RUB': 'коп.', 'USD': 'цента', 'EUR': 'цента'};
		groups[9][3]={'RUB': 'коп.', 'USD': 'цента', 'EUR': 'цента'};
		groups[9][4]={'RUB': 'коп.', 'USD': 'цента', 'EUR': 'цента'};

let names=new Array();
		names[1]={0: 'один', 1: 'одна', 2: 'один', 3: 'один', 4: 'один'};
		names[2]={0: 'два', 1: 'две', 2: 'два', 3: 'два', 4: 'два'};
		names[3]='три';
		names[4]='четыре';
		names[5]='пять';
		names[6]='шесть';
		names[7]='семь';
		names[8]='восемь';
		names[9]='девять';
		names[10]='десять';
		names[11]='одиннадцать';
		names[12]='двенадцать';
		names[13]='тринадцать';
		names[14]='четырнадцать';
		names[15]='пятнадцать';
		names[16]='шестнадцать';
		names[17]='семнадцать';
		names[18]='восемнадцать';
		names[19]='девятнадцать';
		names[20]='двадцать';
		names[30]='тридцать';
		names[40]='сорок';
		names[50]='пятьдесят';
		names[60]='шестьдесят';
		names[70]='семьдесят';
		names[80]='восемьдесят';
		names[90]='девяносто';
		names[100]='сто';
		names[200]='двести';
		names[300]='триста';
		names[400]='четыреста';
		names[500]='пятьсот';
		names[600]='шестьсот';
		names[700]='семьсот';
		names[800]='восемьсот';
		names[900]='девятьсот';

	let r			=		'', i,	j;
	let y			=		Math.floor(x);
	
if (y>0) {
	let t		=		new Array();

	for (i = 0 ; i <= 4 ; i++) {
		t[i]	=	y%1000;
		y			=	Math.floor(y/1000);
	};

	let d		=		new Array();
	for (i = 0 ; i <= 4; i++) {
		d[i]			=		new Array();
		d[i][0]		=		t[i] % 10;
		d[i][10]	=		t[i] % 100-d[i][0];
		d[i][100]	=		t[i] - d[i][10] - d[i][0];
		d[i][11]	=		t[i] % 100;
	}

	for (i = 4; i >= 0; i--) {
		if (t[i] > 0) {
			if (names[d[i][100]])  r += ' ' + ((typeof(names[d[i][100]])=='object')?(names[d[i][100]][i]):(names[d[i][100]]));

			if (names[d[i][11]])   r += ' ' + ((typeof(names[d[i][11]])=='object')?(names[d[i][11]][i]):(names[d[i][11]]));
			else {
				if (names[d[i][10]]) r += ' ' + ((typeof(names[d[i][10]])=='object')?(names[d[i][10]][i]):(names[d[i][10]]));
				if (names[d[i][0]])  r += ' ' + ((typeof(names[d[i][0]])=='object')?(names[d[i][0]][i]):(names[d[i][0]]));
			};

			if (names[d[i][11]])  j = d[i][11];
			else  j = d[i][0];
			if (groups[i][j]) {
				if (i == 0)		r += ' ' + groups[i][j][currency];
				else					r += ' ' + groups[i][j];
			} else {
				if (i == 0) 	r += ' ' + groups[i][-1][currency];
				else 					r += ' ' + groups[i][-1];
			};
		};
	};
	if (t[0] == 0) r += ' ' + groups[0][-1][currency];
} else  r = 'Ноль ' + groups[0][-1][currency];

y=((x - Math.floor(x))*100).toFixed();
if (y < 10) y = '0' + y;

	r 	= 	r.trimMiddle();
	r 	= 	r.substr(0,1).toUpperCase()+r.substr(1);
	r 	+= 	' ' + y;

	y 	= 	y * 1;

if (names[y])    j 	= 	y;
else   j		=		y % 10;
if (groups[9][j])  r 	+=	' ' + groups[9][j][currency];
else r		+=	' ' + groups[9][-1][currency];
return r;
}

String.prototype.initials = function() {
	let names = htmlspecialchars(this).split(' '),
			initials = names[0].substring(0, 1).toUpperCase();
	if (names.length > 1) {
			initials += names[names.length - 1].substring(0, 1).toUpperCase();
	};
	return initials;
};

export {};
