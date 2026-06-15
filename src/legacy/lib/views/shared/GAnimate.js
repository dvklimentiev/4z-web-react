export default class GAnimate{
	constructor({timing, init, draw}){
		//
		//let FuncBound = this
		return function(duration){
			let start = performance.now()
			if(typeof init === "function") init()
			requestAnimationFrame(function animate(time) {
		  		// timeFraction изменяется от 0 до 1
		  		let timeFraction = (time - start) / duration
		  		if (timeFraction > 1) timeFraction = 1
	  
		  		let progress = typeof timing === "function" ? timing(timeFraction): timeFraction; //linear
	  
		  		if (typeof draw === "function") draw(progress); // отрисовать её
	  
		  		if (timeFraction < 1) {
					requestAnimationFrame(animate)
		  		}
			})
		}
	}
	static get timings (){
		return {
			linear: function(timeFraction) {
				return timeFraction
			},
			quad: function(timeFraction) {
				return Math.pow(timeFraction, 2)
			},
			circ: function(timeFraction) {
				return 1 - Math.sin(Math.acos(timeFraction))
			},
			back: function(x, timeFraction) {
				return Math.pow(timeFraction, 2) * ((x + 1) * timeFraction - x)
			},
			elastic: function(x, timeFraction) {
				return Math.pow(2, 10 * (timeFraction - 1)) * Math.cos(20 * Math.PI * x / 3 * timeFraction)
			},
		}
	}
}