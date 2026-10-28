import './lib.scss'

class UISVGGraph {
  static svg(attr) {
    let element = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    this.setAttributes(element, attr)
    return element
  }
  static marker(attr) {
    let element = document.createElementNS('http://www.w3.org/2000/svg','marker')
    this.setAttributes(element, attr)
    return element      
  }
  static line(attr) {
    let element = document.createElementNS('http://www.w3.org/2000/svg','line')
    this.setAttributes(element, attr)
    return element      
  }
  static rect(attr) {
    let element = document.createElementNS('http://www.w3.org/2000/svg','rect')
    this.setAttributes(element, attr)
    return element      
  }
  static text(attr, content) {
    let element = document.createElementNS('http://www.w3.org/2000/svg','text')
    this.setAttributes(element, attr)
    if (typeof content == "string") element.textContent = content
    return element
  }
  static path(attr) {
    let element = document.createElementNS('http://www.w3.org/2000/svg','path')
    this.setAttributes(element, attr)
    return element      
  }
  static group(attr) {
    let element = document.createElementNS('http://www.w3.org/2000/svg','g')
    this.setAttributes(element, attr)
    return element
  }
  static groupAt(data) {
    let bound = this
    if (!(data instanceof Object) || !(data.attr instanceof Object)) throw new Error("Svg Group create Error: Invalid data")
    let element = this.group(data.attr)
    if (data.content instanceof Array) {
      data.content.forEach(it=>{
        switch(it.type) {
          case 'line': 
            let line = bound.line(it.attr)
            element.appendChild(line)
          break;
          case 'rect': 
            let rect = bound.rect(it.attr)
            element.appendChild(rect)
          break;
          case 'path': 
            let path = bound.path(it.attr)
            element.appendChild(path)
          break;
          case 'text': 
            let text = bound.text(it.attr, it.textContent)
            element.appendChild(text)
          break;
          default:
            console.error("Неизвестный тип элемента")
          break;
        }          
      })
    }
    return element
  }
  static markerAtPatch(attr) {
    let marker = this.marker(attr) 
    if (attr instanceof Object && attr.path) { 
      let markerPath = document.createElementNS('http://www.w3.org/2000/svg','path')
      markerPath.setAttribute("d", attr.path)      
      marker.appendChild(markerPath)
    }
    return marker  
  } 
  static setAttributes(el, attrs) {
    if (attrs instanceof Object) 
    for(var key in attrs) {
      el.setAttribute(key, attrs[key]);
    }
  }
}

export default class UIElementsSVGLibraly {
  static build() {
    let element = UISVGGraph.svg({xmlns: "http://www.w3.org/2000/svg", 'xmlns:xlink': "http://www.w3.org/1999/xlink", width: '0', height: '0', version: '1.1'})
    
    const definitions = document.createElementNS('http://www.w3.org/2000/svg','defs')
    element.appendChild(definitions)

    const markers = [
      {id: 'tail', viewBox: "0 0 8 8", refX: "4", refY: "4", markerWidth: "8", markerHeight: "8", 'stroke-width': "1", orient: "auto", fill: "none", stroke: "black", path: "M 8 8 L 4 4 L 8 0"},
      {id: "arrow", viewBox: "0 0 8 8", refX: "4", refY: "4", markerWidth: "8", markerHeight: "8", 'stroke-width':  "1",  orient: "auto", fill: "none", stroke: "black", path: "M 0 0 L 4 4 L 0 8"},
      {id: "arrow-fill", viewBox: "0 0 8 8", refX: "4", refY: "4", markerWidth: "8", markerHeight: "8", 'stroke-width':  "1",  orient: "auto", stroke: "black", path: "M 0 0 L 4 4 L 0 8 z"},
      {id: "dash", viewBox: "0 0 6 6", refX: "3", refY: "3", markerWidth: "6", markerHeight: "6", 'stroke-width':  "1",  orient: "auto", fill: "none", stroke: "black", path: "M 3 0 L 3 6"},
      {id: "ground", viewBox: "0 0 12 12", refX: "1", refY: "6", markerWidth: "12", markerHeight: "12", 'stroke-width':  "1",  orient: "auto", fill: "none", stroke: "black", path: "M 1 0 L 1 12 M 3 2 L 3 10 M 5 4 L 5 8"},
    ]

    const groups = [ 
      { 
        attr: {id: "cell-equipment"}, 
        content: [
          {type: "line", attr: {class: "main", x1: "50", y1: "150", x2: "50", y2: "220"}},
          {type: "line", attr: {class: "main", x1: "15", y1: "150", x2: "50", y2: "150"}},
          {type: "line", attr: {class: "main", x1: "50", y1: "150", x2: "85", y2: "150"}},
          {type: "line", attr: {class: "main", x1: "50", y1: "220", x2: "50", y2: "250", 'marker-end': "url(#arrow-fill)"}},
          {type: "line", attr: {class: "main", x1: "15", y1: "220", x2: "15", y2: "230", 'marker-end': "url(#ground)"}},
          {type: "line", attr: {class: "main", x1: "85", y1: "220", x2: "85", y2: "230", 'marker-end': "url(#ground)"}}
        ]
      },
      { 
        attr: {id: "vacuum-breaker"}, 
        content: [
          {type: "line", attr: {class: "main", x1:"0", y1:"0", x2:"0", y2:"30", 'marker-end':"url(#tail)"}},
          {type: "line", attr: {class: "main", x1:"0", y1:"150", x2:"0", y2:"120", 'marker-end':"url(#tail)"}},          
        ]
      },
      { 
        attr: {id: "vacuum-camera-unreliable"}, 
        content: [
          {type: "line", attr: {class: "main", x1: "0", y1: "22", x2: "0", y2: "0", 'marker-end': "url(#arrow)"}},
          {type: "line", attr: {class: "main", x1: "0", y1: "54", x2: "0", y2: "76", 'marker-end': "url(#arrow)"}},
          {type: "rect", attr: {class: "main", x: "-16", y: "22", width: "32", height: "32", fill: "#f0f0f0", 'stroke-linecap': "butt"}},
          {type: "text", attr: {x: "-8", y: "48", class: "normal"}, textContent: "?"},
        ]
      },
      { 
        attr: {id: "vacuum-camera-close"}, 
        content: [
          {type: "line", attr: {class: "main", x1: "0", y1: "22", x2: "0", y2: "0", 'marker-end': "url(#arrow)"}},
          {type: "line", attr: {class: "main", x1: "0", y1: "54", x2: "0", y2: "76", 'marker-end': "url(#arrow)"}},
          {type: "rect", attr: {class: "main", x: "-16", y: "22", width: "32", height: "32", fill: "none", 'stroke-linecap': "butt"}},
          {type: "line", attr: {class: "main", x1: "-12", y1: "38", x2: "12", y2: "38"}},
        ]
      },
      { 
        attr: {id: "vacuum-camera-open"}, 
        content: [
          {type: "line", attr: {class: "main", x1: "0", y1: "22", x2: "0", y2: "0", 'marker-end': "url(#arrow)"}},
          {type: "line", attr: {class: "main", x1: "0", y1: "54", x2: "0", y2: "76", 'marker-end': "url(#arrow)"}},
          {type: "rect", attr: {class: "main", x: "-16", y: "22", width: "32", height: "32", fill: "none", 'stroke-linecap': "butt"}},
          {type: "line", attr: {class: "main", x1: "0", y1: "26", x2: "0", y2: "50"}},
        ]
      }, 
      { 
        attr: {id: "ground-resistor"}, 
        content: [
          {type: "line", attr: {class: "main", x1:"0", y1:"0", x2:"0", y2:"17"}},
          {type: "line", attr: {class: "main", x1:"-15", y1:"20", x2:"15", y2:"50"}},
          {type: "line", attr: {class: "main", x1:"15", y1:"50", x2:"15", y2:"55"}},
          {type: "line", attr: {class: "main", x1:"0", y1:"53", x2:"0", y2:"70"}},
          {type: "rect", attr: {class: "main", x:"-8", y:"17", width:"16", height:"36", fill:"none", 'stroke-linecap':"butt"}},
        ]
      },
      { 
        attr: {id: "ground-blades-unreliable"}, 
        content: [
          {type: "line", attr: {class: "main", x1:"0", y1:"0", x2:"0", y2:"25", 'marker-end':"url(#dash)"}},
          {type: "line", attr: {class: "main", x1:"0", y1:"45", x2:"0", y2:"70", 'marker-start':"url(#dash)"}},
          {type: "text", attr: {x: "-6", y: "42", class: "small"}, textContent: "?"},
        ]
      },
      { 
        attr: {id: "ground-blades-open"}, 
        content: [
          {type: "line", attr: {class: "main", x1:"0", y1:"0", x2:"0", y2:"25", 'marker-end':"url(#dash)"}},
          {type: "line", attr: {class: "main", x1:"-8", y1:"35", x2:"8", y2:"35"}},
          {type: "line", attr: {class: "main", x1:"0", y1:"45", x2:"0", y2:"70", 'marker-start':"url(#dash)"}},            
        ]
      },
      { 
        attr: {id: "ground-blades-close"}, 
        content: [
          {type: "line", attr: {class: "main", x1:"0", y1:"0", x2:"0", y2:"25", stroke:"black",'stroke-width':"2", 'marker-end':"url(#dash)"}},
          {type: "line", attr: {class: "main", x1:"0", y1:"27", x2:"0", y2:"43", stroke:"black",'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"0", y1:"45", x2:"0", y2:"70", stroke:"black",'stroke-width':"2", 'marker-start':"url(#dash)"}},            
        ]
      },
      { 
        attr: {id: "trolley-equipment"}, //Выкатная тележка выключателя(статичные части)
        content: [
          {type: "line", attr: {class: "main", x1:"28", y1:"1", x2:"28", y2:"34", stroke:"black", 'stroke-width':"2", 'marker-end':"url(#tail)"}},
          {type: "line", attr: {class: "main", x1:"28", y1:"44", x2:"28", y2:"65", stroke:"black", 'stroke-width':"2", 'marker-start':"url(#tail)"}},
          {type: "rect", attr: {class: "main", x:"5", y:"65", width:"48", height:"43", fill:"none", 'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"28", y1:"108", x2:"28", y2:"129", stroke:"black", 'stroke-width':"2", 'marker-end':"url(#arrow)"}},
          {type: "line", attr: {class: "main", x1:"28", y1:"139", x2:"28", y2:"169", stroke:"black", 'stroke-width':"2", 'marker-start':"url(#arrow)"}},        
        ]
      },
      { 
        attr: {id: "trolley-br-on"}, //Выкатная тележка выключателя в рабочем положении, выключатель включен
        content: [
          {type: "line", attr: {class: "main", x1:"28", y1:"1", x2:"28", y2:"34", stroke:"black", 'stroke-width':"2", 'marker-end':"url(#tail)"}},
          {type: "line", attr: {class: "main", x1:"28", y1:"44", x2:"28", y2:"65", stroke:"black", 'stroke-width':"2", 'marker-start':"url(#tail)"}},
          {type: "rect", attr: {class: "main", x:"5", y:"65", width:"48", height:"43", fill:"none", 'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"28", y1:"70", x2:"28", y2:"102", stroke:"black", 'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"28", y1:"108", x2:"28", y2:"129", stroke:"black", 'stroke-width':"2", 'marker-end':"url(#arrow)"}},
          {type: "line", attr: {class: "main", x1:"28", y1:"139", x2:"28", y2:"169", stroke:"black", 'stroke-width':"2", 'marker-start':"url(#arrow)"}}, 
        ]
      },
      { 
        attr: {id: "trolley-br-off"}, //Выкатная тележка выключателя в рабочем положении, выключатель отключен
        content: [
          {type: "line", attr: {class: "main", x1:"28", y1:"1", x2:"28", y2:"34", stroke:"black", 'stroke-width':"2", 'marker-end':"url(#tail)"}},
          {type: "line", attr: {class: "main", x1:"28", y1:"44", x2:"28", y2:"65", stroke:"black", 'stroke-width':"2", 'marker-start':"url(#tail)"}},
          {type: "rect", attr: {class: "main", x:"5", y:"65", width:"48", height:"43", fill:"none", 'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"13", y1:"85", x2:"45", y2:"85", stroke:"black", 'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"28", y1:"108", x2:"28", y2:"129", stroke:"black", 'stroke-width':"2", 'marker-end':"url(#arrow)"}},
          {type: "line", attr: {class: "main", x1:"28", y1:"139", x2:"28", y2:"169", stroke:"black", 'stroke-width':"2", 'marker-start':"url(#arrow)"}},  
        ]
      },
      { 
        attr: {id: "trolley-repair"}, //Выкатная тележка выключателя в ремонтном положении выключатель отключен;
        content: [
          {type: "line", attr: {class: "main", x1:"28", y1:"1", x2:"28", y2:"34", stroke:"black", 'stroke-width':"2", 'marker-end':"url(#tail)"}},
          {type: "line", attr: {class: "main", x1:"22", y1:"43", x2:"34", y2:"43", stroke:"black", 'stroke-width':"2",}},
          {type: "line", attr: {class: "main", x1:"28", y1:"44", x2:"28", y2:"65", stroke:"black", 'stroke-width':"2", 'marker-start':"url(#tail)"}},
          {type: "rect", attr: {class: "main", x:"5", y:"65", width:"48", height:"43", fill:"none", 'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"28", y1:"108", x2:"28", y2:"129", stroke:"black", 'stroke-width':"2", 'marker-end':"url(#arrow)"}},
          {type: "line", attr: {class: "main", x1:"22", y1:"130", x2:"34", y2:"130", stroke:"black", 'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"28", y1:"139", x2:"28", y2:"169", stroke:"black", 'stroke-width':"2", 'marker-start':"url(#arrow)"}}, 
        ]
      },
      { 
        attr: {id: "trolley-control"}, //Выкатная тележка выключателя в контрольном положении выключатель отключен.
        content: [
          {type: "line", attr: {class: "main", x1:"28", y1:"1", x2:"28", y2:"34", stroke:"black", 'stroke-width':"2", 'marker-end':"url(#tail)"}},
          {type: "line", attr: {class: "main", x1:"22", y1:"43", x2:"34", y2:"43", stroke:"black", 'stroke-width':"2",}},
          {type: "line", attr: {class: "main", x1:"28", y1:"44", x2:"28", y2:"65", stroke:"black", 'stroke-width':"2", 'marker-start':"url(#tail)"}},
          {type: "rect", attr: {class: "main", x:"5", y:"65", width:"48", height:"43", fill:"none", 'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"28", y1:"108", x2:"28", y2:"129", stroke:"black", 'stroke-width':"2", 'marker-end':"url(#arrow)"}},
          {type: "line", attr: {class: "main", x1:"22", y1:"130", x2:"34", y2:"130", stroke:"black", 'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"28", y1:"139", x2:"28", y2:"169", stroke:"black", 'stroke-width':"2", 'marker-start':"url(#arrow)"}},
          {type: "text", attr: {x: "40", y: "55", class: "normal" , font:"Arial", size:"13", fill:"black"}, textContent: "К"}, 
        ]
      },
      { 
        attr: {id: "pullout-t-equipment"}, //Выкатная тележка разъединителя(статичная часть);
        content: [
          {type: "line", attr: {class: "main", x1:"29", y1:"1", x2:"29", y2:"22", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"24", y1:"26", x2:"29", y2:"22", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"22", x2:"34", y2:"26", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"24", y1:"35", x2:"29", y2:"30", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"30", x2:"34", y2:"35", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"32", x2:"29", y2:"86", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"34", y1:"84", x2:"29", y2:"88", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"24", y1:"84", x2:"29", y2:"88", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"96", x2:"24", y2:"92", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"34", y1:"92", x2:"29", y2:"96", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"117", x2:"29", y2:"96", stroke:"black",  'stroke-width':"2"}}                                
        ]
      },
      { 
        attr: {id: "pullout-t-work"}, //Выкатная тележка разъединителя в рабочем положении;
        content: [
          {type: "line", attr: {class: "main", x1:"29", y1:"1", x2:"29", y2:"22", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"24", y1:"26", x2:"29", y2:"22", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"22", x2:"34", y2:"26", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"24", y1:"35", x2:"29", y2:"30", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"30", x2:"34", y2:"35", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"32", x2:"29", y2:"86", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"34", y1:"84", x2:"29", y2:"88", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"24", y1:"84", x2:"29", y2:"88", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"96", x2:"24", y2:"92", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"34", y1:"92", x2:"29", y2:"96", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"117", x2:"29", y2:"96", stroke:"black",  'stroke-width':"2"}}            
        ]
      },
      { 
        attr: {id: "pullout-t-repair"}, //Выкатная тележка разъединителя в ремонтном положении;
        content: [
          {type: "line", attr: {class: "main", x1:"29", y1:"1", x2:"29", y2:"22", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"24", y1:"26", x2:"29", y2:"22", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"22", x2:"34", y2:"26", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"25", y1:"30", x2:"33", y2:"30", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"24", y1:"35", x2:"29", y2:"30", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"30", x2:"34", y2:"35", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"32", x2:"29", y2:"86", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"34", y1:"84", x2:"29", y2:"88", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"25", y1:"88", x2:"33", y2:"88", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"25", y1:"84", x2:"29", y2:"88", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"96", x2:"24", y2:"92", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"34", y1:"92", x2:"29", y2:"96", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"117", x2:"29", y2:"96", stroke:"black",  'stroke-width':"2"}}            
        ]
      },
      { 
        attr: {id: "pullout-t-control"}, //Выкатная тележка разъединителя в контрольном положении;
        content: [
          {type: "line", attr: {class: "main", x1:"29", y1:"1", x2:"29", y2:"22", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"24", y1:"26", x2:"29", y2:"22", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"22", x2:"34", y2:"26", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"25", y1:"30", x2:"33", y2:"30", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"24", y1:"35", x2:"29", y2:"30", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"30", x2:"34", y2:"35", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"32", x2:"29", y2:"86", stroke:"black",  'stroke-width':"2"}},
          {type: "text", attr: {x: "43", y: "55", class: "normal" , font:"Arial", size:"13", fill:"black"}, textContent: "К"},
          {type: "line", attr: {class: "main", x1:"34", y1:"84", x2:"29", y2:"88", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"25", y1:"88", x2:"33", y2:"88", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"25", y1:"84", x2:"29", y2:"88", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"96", x2:"24", y2:"92", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"34", y1:"92", x2:"29", y2:"96", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"117", x2:"29", y2:"96", stroke:"black",  'stroke-width':"2"}}            
        ]
      },
      { 
        attr: {id: "loadswitch-off"}, //Выключатель нагрузки отключен
        content: [
          {type: "line", attr: {class: "main", x1:"28", y1:"1", x2:"28", y2:"70", stroke:"black", 'stroke-width':"2"}},
          {type: "rect", attr: {class: "main", x:"5", y:"70", width:"48", height:"43", fill:"none", 'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"18", y1:"90", x2:"41", y2:"90", stroke:"black", 'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"28", y1:"114", x2:"28", y2:"194", stroke:"black", 'stroke-width':"2"}},
          {type: "text", attr: {x: "30", y: "50", class: "small" , font:"Arial", fill:"black"}, textContent: "ВН"},      
        ]
      },
      { 
        attr: {id: "loadswitch-on"}, //Выключатель нагрузки включен
        content: [
          {type: "line", attr: {class: "main", x1:"28", y1:"1", x2:"28", y2:"70", stroke:"black", 'stroke-width':"2"}},
          {type: "rect", attr: {class: "main", x:"5", y:"70", width:"48", height:"43", fill:"none", 'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"28", y1:"80", x2:"28", y2:"104", stroke:"black", 'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"28", y1:"114", x2:"28", y2:"194", stroke:"black", 'stroke-width':"2"}},
          {type: "text", attr: {x: "30", y: "50", class: "small" , font:"Arial", fill:"black"}, textContent: "ВН"},                           
        ]
      },
      { 
        attr: {id: "fuse"}, //Предохранитель 6 – 35 кВ
        content: [
          {type: "line", attr: {class: "main", x1:"29", y1:"0", x2:"29", y2:"35", stroke:"black", 'stroke-width':"2"}},
          {type: "rect", attr: {class: "main", x:"21", y:"3", width:"15", height:"30", fill:"none", 'stroke-width':"2"}}                                        
        ]
      },
      { 
        attr: {id: "current-transformer"}, //Трансформатор тока
        content: [
          {type: "line", attr: {class: "main", x1: "12", y1: "0", x2: "12", y2: "33", stroke: "black", 'stroke-width': "2"}},
          {type: "line", attr: {class: "main", x1: "32", y1: "13", x2: "22", y2: "13", stroke: "black", 'stroke-width': "2"}},
          {type: "line", attr: {class: "main", x1: "32", y1: "20", x2: "22", y2: "20", stroke: "black", 'stroke-width': "2"}},
          {type: "path", attr: {class: "main", d: "M 2 16 C 1 21 5 27 12 27 C 15 27 18 26 20 24 C 22 22 23 19 23 16 C 23 11 19 5 12 5 C 8 5 6 7 4 8 C 2 10 1 13 1 16 Z", stroke:"black", 'stroke-width':"2"}},
        ]
      },
      { 
        attr: {id: "single-reactor"}, //Токограничивающий реактор одинарный
        content: [
          {type: "path", attr: {class: "main", d: "M 7 32 H 29 V 74 M 29 0 V 11 M 29 54 C 41 54 50 44 50 32 C 50 20 41 10 29 10 M 29 54 C 18 54 8 44 8 32", stroke:"black", 'stroke-width':"2"}},
        ]
      },
      { 
        attr: {id: "shunt-reactor"}, //Реактор шунтирующий: без возможности регулирования 
        content: [
          {type: "path", attr: {class: "main", d: "M 7 32 H 29 V 74 M 29 0 V 11 M 29 54 C 41 54 50 44 50 32 C 50 20 41 10 29 10 M 29 54 C 18 54 8 44 8 32", stroke: "black", 'stroke-width': "2"}},
          {type: "line", attr: {class: "main", x1: "40", y1: "74", x2: "18", y2: "74", stroke: "black", 'stroke-width': "2"}},
          {type: "line", attr: {class: "main", x1: "23", y1: "78", x2: "35", y2: "78", stroke: "black", 'stroke-width': "2"}},
          {type: "line", attr: {class: "main", x1: "26", y1: "82", x2: "31", y2: "82", stroke: "black", 'stroke-width': "2"}},                                                                      
        ]
      },
      { 
        attr: {id: "shunt-reactor-control"}, //Реакторы шунтирующие: с возможностью регулирования
        content: [
          {type: "path", attr: {class: "main", d: "M 7 32 H 29 V 74 M 29 0 V 11 M 29 54 C 41 54 50 44 50 32 C 50 20 41 10 29 10 M 29 54 C 18 54 8 44 8 32", stroke: "black", 'stroke-width': "2"}},
          {type: "line", attr: {class: "main", x1: "40", y1: "74", x2: "18", y2: "74", stroke: "black", 'stroke-width': "2"}},
          {type: "line", attr: {class: "main", x1: "23", y1: "78", x2: "35", y2: "78", stroke: "black", 'stroke-width': "2"}},
          {type: "line", attr: {class: "main", x1: "26", y1: "82", x2: "31", y2: "82", stroke: "black", 'stroke-width': "2"}},   
          // рпн
          {type: "line", attr: {class: "main", x1: "5", y1: "50", x2: "55", y2: "15", stroke: "black", 'stroke-width': "2", 'marker-end':"url(#arrow-fill)"}}, 

        ]
      },
      { 
        attr: {id: "dual-reactor"}, //Сдвоенный реактор
        content: [
          {type: "path", attr: {class: "main", d: "M 0 40 L 32 40 V 62 M 75 40 H 42 V 62 M 36 0 V 21 M 41 61 C 52 61 57 52 57 40 C 57 29 48 20 37 20 M 33 61 C 22 61 16 52 16 40 C 16 29 24 20 35 20", stroke:"black", 'stroke-width':"2"}},
        ]
      },
      { 
        attr: {id: "auto-breaker-on"}, //Автоматический выключтель ВКЛ
        content: [
          {type: "line", attr: {class: "main", x1:"14", y1:"0", x2:"14", y2:"15", 'marker-end':"url(#dash)"}},  
          {type: "line", attr: {class: "main", x1:"14", y1:"35", x2:"14", y2:"50", 'marker-start':"url(#dash)"}},
          {type: "line", attr: {class: "main", x1:"14", y1:"17", x2:"14", y2:"33"}},
          {type: "rect", attr: {class: "main", x:"14", y:"19", width:"4", height:"4", fill:"black"}},   
        ]
      },
      { 
        attr: {id: "auto-breaker-off"}, //Автоматический выключтель ВЫКЛ
        content: [
          {type: "line", attr: {class: "main", x1:"14", y1:"0", x2:"14", y2:"15", 'marker-end':"url(#dash)"}},  
          {type: "line", attr: {class: "main", x1:"14", y1:"35", x2:"14", y2:"50", 'marker-start':"url(#dash)"}},
          {type: "line", attr: {class: "main", x1:"7", y1:"25", x2:"22", y2:"25"}},
          {type: "rect", attr: {class: "main", x:"17", y:"25", width:"4", height:"4", fill:"black"}},   
        ]
      },
      { 
        attr: {id: "arc-reactors"}, //Дугогасящие реакторы: без возможности плавного регулирования
        content: [
          {type: "path", attr: {class: "main", d: "M 20 24 C 17 24 14 22 14 20 C 14 18 17 16 20 16 M 20 16 C 17 16 14 14 14 12 C 14 9 17 8 20 8 L 20 1 M 20 25 C 17 25 14 26 14 29 C 14 31 17 33 20 33 L 20 42", stroke:"black",  'stroke-width': "2"}},        
          {type: "line", attr: {class: "main", x1: "32", y1: "42", x2: "9", y2: "42", stroke: "black",  'stroke-width': "2"}},
          {type: "line", attr: {class: "main", x1: "15", y1: "46", x2: "27", y2: "46", stroke: "black",  'stroke-width': "2"}},
          {type: "line", attr: {class: "main", x1: "17", y1: "50", x2: "23", y2: "50", stroke: "black",  'stroke-width': "2"}},            
        ]
      },
      { 
        attr: {id: "arc-reactors-control"}, //Дугогасящие реакторы: с возможностью плавного регулирования
        content: [
          {type: "path", attr: {class: "main", d: "M 20 24 C 17 24 14 22 14 20 C 14 18 17 16 20 16 M 20 16 C 17 16 14 14 14 12 C 14 9 17 8 20 8 L 20 1 M 20 25 C 17 25 14 26 14 29 C 14 31 17 33 20 33 L 20 42", stroke:"black",  'stroke-width': "2"}},        
          {type: "line", attr: {class: "main", x1: "32", y1: "42", x2: "9", y2: "42", stroke: "black",  'stroke-width': "2"}},
          {type: "line", attr: {class: "main", x1: "15", y1: "46", x2: "27", y2: "46", stroke: "black",  'stroke-width': "2"}},
          {type: "line", attr: {class: "main", x1: "17", y1: "50", x2: "23", y2: "50", stroke: "black",  'stroke-width': "2"}}, 
          // рпн
          {type: "line", attr: {class: "main", x1: "2", y1: "35", x2: "34", y2: "7", stroke: "black",  'stroke-width': "2"}}, 
          {type: "path", attr: {class: "main", d: "M 38 2 L 32 10 L 32 6 L 38 2 Z", stroke: "black", fill: "black", 'stroke-width': "2"}},
        ]
      },
      { 
        attr: {id: "auto-transform-3x"}, //Автотрансформатор трехобмоточный
        content: [
          {type: "path", attr: {class: "main", d: "M 26 27 L 32 31 M 32 31 L 38 27 M 32 31 V 35 V 39 M 33 32 L 38 32", stroke:"black", 'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 33 55 L 27 63 C 27 63 27 64 27 64 H 39 C 40 64 40 63 40 63 L 34 55 C 33 54 33 54 33 55Z", stroke:"black", 'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 15 61 C 15 70 23 77 33 77 C 43 77 50 70 50 61 C 50 52 43 45 33 45 C 23 45 15 52 15 61Z", fill:"none", stroke:"black",'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 15 33 C 15 42 23 49 33 49 C 43 49 50 42 50 33 C 50 24 43 17 33 17 C 23 17 15 24 15 33Z", fill:"none", stroke:"black",'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 31 49 C 44 49 51 41 51 28 C 51 16 41 8 28 8", fill:"none", stroke:"black",'stroke-width':"2"}}, 
          {type: "path", attr: {class: "main", d: "M 29 8 L 29 1", fill:"none", stroke:"black",'stroke-width':"2"}}, 
        ]
      },
      { 
        attr: {id: "auto-transform-3x-rpn"}, //Автотрансформатор трехобмоточный с РПН
        content: [
          {type: "path", attr: {class: "main", d: "M 26 27 L 32 31 M 32 31 L 38 27 M 32 31 V 35 V 39 M 33 32 L 38 32", stroke:"black", 'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 33 55 L 27 63 C 27 63 27 64 27 64 H 39 C 40 64 40 63 40 63 L 34 55 C 33 54 33 54 33 55Z", stroke:"black", 'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 15 61 C 15 70 23 77 33 77 C 43 77 50 70 50 61 C 50 52 43 45 33 45 C 23 45 15 52 15 61Z", fill:"none", stroke:"black",'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 15 33 C 15 42 23 49 33 49 C 43 49 50 42 50 33 C 50 24 43 17 33 17 C 23 17 15 24 15 33Z", fill:"none", stroke:"black",'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 31 49 C 44 49 51 41 51 28 C 51 16 41 8 28 8", fill:"none", stroke:"black",'stroke-width':"2"}}, 
          {type: "path", attr: {class: "main", d: "M 29 8 L 29 1", fill:"none", stroke:"black",'stroke-width':"2"}}, 
          // рпн
          {type: "line", attr: {class: "main", x1: "15", y1: "70", x2: "54", y2: "15", stroke: "black", 'stroke-width': "2", 'marker-end':"url(#arrow-fill)"}},              
        ]
      },
      { 
        attr: {id: "auto-force-transform-2x"}, //Трансформатор силовой двухобмоточный
        content: [
          {type: "path", attr: { class: "main", d: "M 22 11 L 28 16 M 28 16 L 34 11 M 28 16 V 19 V 23", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: { class: "main", d: "M 29 16 L 34 16", fill: "none", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: { class: "main", d: "M 11 17 C 11 26 19 33 29 33 C 39 33 46 26 46 17 C 46 8 39 1 29 1 C 19 1 11 8 11 17Z", fill: "none", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: { class: "main", d: "M 11 46 C 11 54 19 62 29 62 C 39 62 46 54 46 46 C 46 37 39 29 29 29 C 19 29 11 37 11 46Z", fill: "none", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: { class: "main", d: "M 29 39 L 23 48 C 23 48 23 48 23 48 H 35 C 36 48 36 48 36 48 L 30 39 C 29 39 29 39 29 39Z", fill: "none", stroke: "black", 'stroke-width': "2" }},                                           
        ]
      },
      { 
        attr: {id: "auto-force-transform-2x-rpn"}, //Трансформатор силовой двухобмоточный с РПН
        content: [
          {type: "path", attr: { class: "main", d: "M 22 11 L 28 16 M 28 16 L 34 11 M 28 16 V 19 V 23", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: { class: "main", d: "M 29 16 L 34 16", fill: "none", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: { class: "main", d: "M 11 17 C 11 26 19 33 29 33 C 39 33 46 26 46 17 C 46 8 39 1 29 1 C 19 1 11 8 11 17Z", fill: "none", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: { class: "main", d: "M 11 46 C 11 54 19 62 29 62 C 39 62 46 54 46 46 C 46 37 39 29 29 29 C 19 29 11 37 11 46Z", fill: "none", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: { class: "main", d: "M 29 39 L 23 48 C 23 48 23 48 23 48 H 35 C 36 48 36 48 36 48 L 30 39 C 29 39 29 39 29 39Z", fill: "none", stroke: "black", 'stroke-width': "2" }},                       
          // рпн
          {type: "line", attr: {class: "main", x1: "3", y1: "50", x2: "57", y2: "20", stroke: "black", 'stroke-width': "2", 'marker-end':"url(#arrow-fill)"}},   
        ]
      },        
      { 
        attr: {id: "auto-force-transform-3x"}, //Трансформатор силовой трехобмоточный
        content: [
          {type: "path", attr: {class: "main", d: "M 13 17 C 13 26 21 33 30 33 C 39 33 46 26 46 17 C 46 8 39 1 30 1 C21 1 13 8 13 17Z", stroke:"black", 'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 25 35 C 25 44 33 51 42 51 C 51 51 58 44 58 35 C 58 26 51 19 42 19 C 33 19 25 26 25 35Z", fill:"none", stroke:"black",'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 1 35 C 1 44 9 51 18 51 C 27 51 34 44 34 35 C 34 26 27 19 18 19 C 9 19 1 26 1 35Z", fill:"none", stroke:"black",'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 25 11 L 30 14 M 30 14 L 34 11 M 30 14 V 17 V 20", fill:"none", stroke:"black",'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 35 15 L 35 15 L 33 15 L 31 15", fill:"none", stroke:"black",'stroke-width':"2"}},    
          {type: "path", attr: {class: "main", d: "M 41 31 L 45 35 M 45 35 L 49 31 M 45 35 V 38 V 41", fill:"none", stroke:"black",'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 50 36 L 50 36 L 48 36 L 46 36", fill:"none", stroke:"black",'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 12 31 L 6 39 C 6 39 6 40 7 40 H 18 C 18 40 19 39 18 39 L 13 31 C 13 30 12 30 12 31Z", fill:"none", stroke:"black",'stroke-width':"2"}},
         ]
      },
      { 
        attr: {id: "auto-force-transform-3x-rpn"}, //Трансформатор силовой трехобмоточный с РПН
        content: [
          {type: "path", attr: {class: "main", d: "M 13 17 C 13 26 21 33 30 33 C 39 33 46 26 46 17 C 46 8 39 1 30 1 C21 1 13 8 13 17Z", stroke:"black", 'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 25 35 C 25 44 33 51 42 51 C 51 51 58 44 58 35 C 58 26 51 19 42 19 C 33 19 25 26 25 35Z", fill:"none", stroke:"black",'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 1 35 C 1 44 9 51 18 51 C 27 51 34 44 34 35 C 34 26 27 19 18 19 C 9 19 1 26 1 35Z", fill:"none", stroke:"black",'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 25 11 L 30 14 M 30 14 L 34 11 M 30 14 V 17 V 20", fill:"none", stroke:"black",'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 35 15 L 35 15 L 33 15 L 31 15", fill:"none", stroke:"black",'stroke-width':"2"}},    
          {type: "path", attr: {class: "main", d: "M 41 31 L 45 35 M 45 35 L 49 31 M 45 35 V 38 V 41", fill:"none", stroke:"black",'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 50 36 L 50 36 L 48 36 L 46 36", fill:"none", stroke:"black",'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 12 31 L 6 39 C 6 39 6 40 7 40 H 18 C 18 40 19 39 18 39 L 13 31 C 13 30 12 30 12 31Z", fill:"none", stroke:"black",'stroke-width':"2"}},
          // рпн
          {type: "line", attr: {class: "main", x1: "3", y1: "50", x2: "57", y2: "12", stroke: "black", 'stroke-width': "2", 'marker-end':"url(#arrow-fill)"}},  
        ]
      },
      { 
        attr: {id: "transform-voltage-2x"}, //Трансформаторы напряжения: 2-х обмоточный
        content: [
          {type: "line", attr: {class: "main", x1:"19", y1:"0", x2:"19", y2:"14", stroke:"black",  'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 1 30 C 1 39 9 46 19 46 C 29 46 37 39 37 30 C 37 22 29 14 19 14 C 9 14 1 22 1 30Z", stroke:"black", 'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 1 58 C 1 67 9 74 19 74 C 29 74 37 67 37 58 C 37 50 29 42 19 42 C 9 42 1 50 1 58Z", stroke:"black", 'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"19", y1:"73", x2:"19", y2:"88", stroke:"black",  'stroke-width':"2"}},                                                   
        ]
      },
      { 
        attr: {id: "transform-voltage-3x"}, //Трансформаторы напряжения: 3-х обмоточный
        content: [
          {type: "line", attr: {class: "main", x1:"30", y1:"14", x2:"30", y2:"0", stroke:"black",  'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 13 31 C 13 40 21 47 30 47 C 39 47 47 40 47 31 C 47 22 39 15 30 15 C 21 15 13 22 13 31Z", stroke:"black", 'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 25 49 C 25 58 33 65 42 65 C 51 65 59 58 59 49 C 59 40 51 33 42 33 C 33 33 25 40 25 49Z", stroke:"black", 'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 1 49 C 1 58 8 65 17 65 C 27 65 34 58 34 49 C 34 40 27 33 17 33 C 8 33 1 40 1 49Z", stroke:"black", 'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"17", y1:"80", x2:"17", y2:"65", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"45", y1:"80", x2:"45", y2:"65", stroke:"black",  'stroke-width':"2"}},                              
        ]
      },
      { 
        attr: {id: "cab-line-ps"}, //Кабельная линия в пределах ПСКабельная линия в пределах ПС
        content: [
          {type: "line", attr: {class: "main", x1:"92", y1:"3.5", x2:"11", y2:"3.5", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"103", y1:"3.5", x2:"98", y2:"3.5", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"5", y1:"3.5", x2:"0", y2:"3.5", stroke:"black",  'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 10 4 L 6 6 L 6 5 L 6 1 L 10 3 Z", stroke:"#393939", 'stroke-width':"1.5"}},
          {type: "path", attr: {class: "main", d: "M 93 4 L 97 6 L 97 5 L 97 1 L 93 3 Z", stroke:"#393939", 'stroke-width':"1.5"}},       
        ]
      },
      { 
        attr: {id: "link-capacitor"}, //Конденсатор связи
        content: [
          {type: "line", attr: {class: "main", x1:"29", y1:"1", x2:"29", y2:"11", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"15", y1:"12", x2:"40", y2:"12", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"15", y1:"18", x2:"40", y2:"18", stroke:"black",  'stroke-width':"2"}}, 
          {type: "line", attr: {class: "main", x1:"29", y1:"18", x2:"29", y2:"28", stroke:"black",  'stroke-width':"2"}},           
        ]
      },
      { 
        attr: {id: "longit-compensator"}, //Устройство продольной компенсации
        content: [
          {type: "line", attr: {class: "main", x1: "16", y1: "13", x2: "27", y2: "13", stroke: "black", 'stroke-width': "2"}},
          {type: "line", attr: {class: "main", x1: "27", y1: "0", x2: "27", y2: "25", stroke: "black", 'stroke-width': "2"}},
          {type: "line", attr: {class: "main", x1: "32", y1: "0", x2: "32", y2: "25", stroke: "black", 'stroke-width': "2"}},
          {type: "line", attr: {class: "main", x1: "32", y1: "13", x2: "43", y2: "13", stroke: "black", 'stroke-width': "2"}},                                                                         
        ]
      },
      { 
        attr: {id: "longit-compensator-control"}, //Устройство продольной компенсации(упр)
        content: [
          {type: "line", attr: {class: "main", x1: "16", y1: "13", x2: "27", y2: "13", stroke: "black", 'stroke-width': "2"}},
          {type: "line", attr: {class: "main", x1: "27", y1: "0", x2: "27", y2: "25", stroke: "black", 'stroke-width': "2"}},
          {type: "line", attr: {class: "main", x1: "32", y1: "0", x2: "32", y2: "25", stroke: "black", 'stroke-width': "2"}},
          {type: "line", attr: {class: "main", x1: "32", y1: "13", x2: "43", y2: "13", stroke: "black", 'stroke-width': "2"}},   
          {type: "line", attr: {class: "main", x1: "12", y1: "25", x2: "53", y2: "5", stroke: "black",  'stroke-width': "2", 'marker-end':"url(#arrow-fill)"}},                                                                 
        ]
      },
      { 
        attr: {id: "short-circuiting-off"}, //Короткозамыкатель
        content: [
          {type: "line", attr: {class: "main", x1:"29", y1:"2", x2:"29", y2:"48", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"22", y1:"48", x2:"36", y2:"48", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"89", x2:"60", y2:"60", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"89", x2:"60", y2:"60", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"37", y1:"72", x2:"47", y2:"72", stroke:"black",  'stroke-width':"2"}}, 
          {type: "line", attr: {class: "main", x1:"29", y1:"126", x2:"29", y2:"95", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"36", y1:"95", x2:"22", y2:"95", stroke:"black",  'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 28 72 L 36 76 L 36 67 L 26 71 Z", fill: "#000000", stroke: "#000000", 'stroke-width': "2",}},                                 
        ]
      },
      { 
        attr: {id: "overvoltage-limiter"}, //Ограничитель перенапряжений
        content: [
          {type: "line", attr: {class: "main", x1:"29", y1:"1", x2:"29", y2:"12", stroke:"black",  'stroke-width':"2"}},
          {type: "rect", attr: {class: "main", x: "25", y: "12", width: "8", height: "24", fill: "none", 'stroke-linecap': "butt"}},
          {type: "line", attr: {class: "main", x1:"38", y1:"13", x2:"21", y2:"30", stroke:"black",  'stroke-width':"2"}}, 
          {type: "line", attr: {class: "main", x1:"21", y1:"30", x2:"21", y2:"35", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"37", x2:"29", y2:"50", stroke:"black",  'stroke-width':"2", 'marker-end':"url(#ground)" }},                             
        ]
      },
      { 
        attr: {id: "separator-on"}, //Отделитель ВКЛ
        content: [
          {type: "line", attr: {class: "main", x1: "29", y1: "2", x2: "29", y2: "35", stroke: "black", 'stroke-width': "2"}},
          {type: "line", attr: {class: "main", x1: "22", y1: "35", x2: "36", y2: "35", stroke: "black", 'stroke-width': "2"}}, 
          {type: "line", attr: {class: "main", x1: "29", y1: "40", x2: "29", y2: "65", stroke: "black", 'stroke-width': "2"}},
          {type: "line", attr: {class: "main", x1: "30", y1: "52", x2: "50", y2: "52", stroke: "black", 'stroke-width': "2",'marker-end': "url(#arrow-fill)"}},   
          {type: "line", attr: {class: "main", x1: "21", y1: "70", x2: "38", y2: "70", stroke: "black", 'stroke-width': "2"}},  
          {type: "line", attr: {class: "main", x1: "30", y1: "70", x2: "30", y2: "100", stroke: "black", 'stroke-width': "2"}},                                             
        ]
      },
      { 
        attr: {id: "separator-off"}, //Отделитель ВЫКЛ
        content: [
          {type: "line", attr: { class: "main", x1: "29", y1: "2", x2: "29", y2: "35", stroke: "black", 'stroke-width': "2" }},
          {type: "line", attr: { class: "main", x1: "22", y1: "35", x2: "36", y2: "35", stroke: "black", 'stroke-width': "2" }},
          {type: "line", attr: { class: "main", x1: "22", y1: "65", x2: "52", y2: "35", stroke: "black", 'stroke-width': "2" }},
          {type: "line", attr: { class: "main", x1: "37", y1: "50", x2: "57", y2: "50", stroke: "black", 'stroke-width': "2", "marker-end": "url(#arrow-fill)"}},
          {type: "line", attr: { class: "main", x1: "21", y1: "70", x2: "38", y2: "70", stroke: "black", 'stroke-width': "2" }},
          {type: "line", attr: { class: "main", x1: "30", y1: "70", x2: "30", y2: "100", stroke: "black", 'stroke-width': "2" }},                                
        ]
      },
      { 
        attr: {id: "cross-n-con-var1"}, //Пересечение электрических соединений, не образующее контакт в1
        content: [
          {type: "path", attr: {class: "main", d: "M 29 1 L 29 11 M 29 23 C 32 23 35 20 35 17 C 35 13 32 11 29 11 M 29 23 L 29 28 L 29 33", fill: "none", stroke: "#000000", 'stroke-width': "2",}},
          {type: "line", attr: {class: "main", x1:"15", y1:"17", x2:"44", y2:"17", stroke:"black",  'stroke-width':"2"}},                                                          
        ]
      },
      { 
        attr: {id: "cross-n-con-var2"}, //Пересечение электрических соединений, не образующее контакт в2
        content: [
          {type: "rect", attr: {class: "main", x: "13", y: "15", width: "32", height: "6", fill: "#000000", 'stroke-linecap': "butt"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"2", x2:"29", y2:"34", stroke:"black",  'stroke-width':"2"}},                                        
        ]
      },
      { 
        attr: {id: "cross-a-con-up"}, //Пересечение электрических цепей, образующее контакт в1(верх)
        content: [
          {type: "line", attr: {class: "main", x1:"29", y1:"2", x2:"29", y2:"31", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"16", y1:"30", x2:"40", y2:"30", stroke:"black",  'stroke-width':"2"}},                                     
        ]
      },
      { 
        attr: {id: "cross-a-con-down"}, //Пересечение электрических цепей, образующее контакт в1(вниз)
        content: [
          {type: "line", attr: {class: "main", x1:"29", y1:"2", x2:"29", y2:"31", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"16", y1:"2", x2:"40", y2:"2", stroke:"black",  'stroke-width':"2"}},                         
        ]
      },
      { 
        attr: {id: "cross-b-con-up"}, //Пересечение электрических цепей, образующее контакт в2(верх)
        content: [
          {type: "rect", attr: {class: "main", x: "13", y: "32", width: "32", height: "6", fill: "#000000", 'stroke-linecap': "butt"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"2", x2:"29", y2:"34", stroke:"black",  'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 26 34 a 3 3 0 1 0 6 0 a 3 3 0 1 0 -6 0", fill: "white", stroke: "#000000", 'stroke-width': "1",}},             
        ]
      },
      { 
        attr: {id: "cross-b-con-down"}, //Пересечение электрических цепей, образующее контакт в2(вниз)
        content: [
          {type: "rect", attr: {class: "main", x: "13", y: "0", width: "32", height: "6", fill: "#000000", 'stroke-linecap': "butt"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"6", x2:"29", y2:"40", stroke:"black",  'stroke-width':"2"}},
          {type: "path", attr: {class: "main", d: "M 26 5 a 3 3 0 1 0 6 0 a 3 3 0 1 0 -6 0", fill: "white", stroke: "#000000", 'stroke-width': "1",}},                                   
        ]
      },
      { 
        attr: {id: "discharger"}, //Разрядник
        content: [
          {type: "line", attr: {class: "main", x1:"29", y1:"1", x2:"29", y2:"22", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"22", x2:"30", y2:"20", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"22", x2:"28", y2:"20", stroke:"black",  'stroke-width':"2"}},
          {type: "rect", attr: {class: "main", x: "25", y: "12", width: "8", height: "24", fill: "none", 'stroke-linecap': "butt"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"25", x2:"30", y2:"27", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"25", x2:"28", y2:"27", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"25", x2:"29", y2:"50", stroke:"black",  'stroke-width':"2", "marker-end": "url(#ground)"}},
        ]
      },
      { 
        attr: {id: "sync-compensator"}, //Синхронный компенсатор
        content: [
          {type: "path", attr: {class: "main", d: "M 17 15 C 17 22 23 29 30 29 C 38 29 43 22 43 15 C 43 7 38 1 30 1 C 23 1 17 7 17 15 Z", fill: "none", stroke: "#000000", 'stroke-width': "1",}},
          {type: "line", attr: {class: "main", x1:"24", y1:"12", x2:"37", y2:"12", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"24", y1:"18", x2:"37", y2:"18", stroke:"black",  'stroke-width':"2"}},
        ]
      },
      { 
        attr: {id: "curr-transform"}, //Трансформатор тока
        content: [
          {type: "path", attr: {class: "main", d: "M 17 17 A 10 12 0 1 0 41 17 A 10 12 0 1 0 17 17", fill: "none", stroke: "#000000", 'stroke-width': "2",}},
          {type: "line", attr: {class: "main", x1:"41", y1:"13", x2:"55", y2:"13", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"40", y1:"23", x2:"55", y2:"23", stroke:"black",  'stroke-width':"2"}},
          {type: "line", attr: {class: "main", x1:"29", y1:"0", x2:"29", y2:"33", stroke:"black",  'stroke-width':"2"}},
        ]
      },
      { 
        attr: {id: "con-filter"}, //Фильтр присоединения
        content: [
          {type: "rect", attr: {class: "main", x: "15", y: "3", width: "33", height: "20", fill: "none", 'stroke-linecap': "butt"}},
          {type: "text", attr: {x: "17", y: "20", class: "small" , font:"Arial", stroke:"black"}, textContent: "ФП"}, 
        ]
      },
      { 
        attr: {id: "stk"}, //Статический тиристорный компенсатор
        content: [
          {type: "rect", attr: {class: "main", x: "15", y: "3", width: "33", height: "35", fill: "none", 'stroke-linecap': "butt"}},
          {type: "text", attr: {x: "17", y: "25", class: "small" , font:"Arial", stroke:"black"}, textContent: "стк"}, 
        ]
      },
      { 
        attr: {id: "fku"}, //Фильтрокомпенсирующее устройство
        content: [
          {type: "rect", attr: {class: "main", x: "12", y: "3", width: "39", height: "35", fill: "none", 'stroke-linecap': "butt"}},
          {type: "text", attr: {x: "13", y: "25", class: "small" , font:"Arial", stroke:"black"}, textContent: "фку"}, 
        ]
      },
      { 
        attr: {id: "fsu"}, //Фильтросимметрирующее устройство
        content: [
          {type: "rect", attr: {class: "main", x: "12", y: "3", width: "39", height: "35", fill: "none", 'stroke-linecap': "butt"}},
          {type: "text", attr: {x: "13", y: "25", class: "small" , font:"Arial", stroke:"black"}, textContent: "фсу"}, 
        ]
      },
      { 
        attr: {id: "statcom"}, //Статический компенсатор
        content: [
          {type: "rect", attr: {class: "main", x: "15", y: "3", width: "77", height: "30", fill: "none", 'stroke-linecap': "butt"}},
          {type: "text", attr: {x: "17", y: "22", class: "small" , font:"Arial", stroke:"black"}, textContent: "статком"}, 
        ]
      },
      { 
        attr: {id: "async-compensator"}, //Асинхронизированный синхронный компенсатор
        content: [
          {type: "path", attr: {class: "main", d: "M 17 15 C 17 22 23 29 30 29 C 38 29 43 22 43 15 C 43 7 38 1 30 1 C 23 1 17 7 17 15 Z", fill: "none", stroke: "#000000", 'stroke-width': "1",}},
          {type: "line", attr: {class: "main", x1:"22", y1:"15", x2:"38", y2:"15", stroke:"black",  'stroke-width':"2"}},
        ]
      },
      { 
        attr: {id: "operating-ground"}, //Рабочее заземление
        content: [
          {type: "line", attr: {class: "main", x1: "29", y1: "0", x2: "29", y2: "20", stroke: "black",  'stroke-width': "2", "marker-end": "url(#ground)"}},
        ]
      },
      { 
        attr: {id: "generator"}, //Генератор
        content: [
          {type: "path", attr: {class: "main", d: "M 17 14 A 12 12 0 1 0 41 14 A 12 12 0 1 0 17 14", fill: "none", stroke: "#000000", 'stroke-width': "2",}},
          {type: "path", attr: {class: "main", d: "M 29 13 C 29 15 27 17 25 17 C 23 17 22 15 22 13 M 29 14 C 29 12 32 10 34 10 C 36 11 38 13 37 15", fill: "none", stroke: "#000000", 'stroke-width': "2",}}, 
        ]
      },
      { 
        attr: {id: "injector"}, //Инъекция
        content: [
          {type: "path", attr: {class: "main", d: "M 37 14 L 30 2 C 30 1 29 1 29 2 L 22 14", fill: "none", stroke: "#000000", 'stroke-width': "2",}},
          {type: "path", attr: {class: "main", d: "M 22 29 L 29 41 C 29 41 30 41 30 41 L 37 29", fill: "none", stroke: "#000000", 'stroke-width': "2",}},
          {type: "path", attr: {class: "main", d: "M 37 14 H 33 V 28 H 37", fill: "none", stroke: "#000000", 'stroke-width': "2",}},
          {type: "path", attr: {class: "main", d: "M 22 14 H 26 V 28 H 22", fill: "none", stroke: "#000000", 'stroke-width': "2",}},
        ]
      },
      { 
        attr: {id: "Transform2xf"}, //Трансформатор 2х обмоточный фазосдвигающий (фазоповоротный)
        content: [
          {type: "path", attr: {class: "main", d: "M 22 11 L 28 16 M 28 16 L 34 11 M 28 16 V 19 V 23", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: {class: "main", d: "M 29 16 L 34 16", fill: "none", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: {class: "main", d: "M 11 17 C 11 26 19 33 29 33 C 39 33 46 26 46 17 C 46 8 39 1 29 1 C 19 1 11 8 11 17Z", fill: "none", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: {class: "main", d: "M 11 46 C 11 54 19 62 29 62 C 39 62 46 54 46 46 C 46 37 39 29 29 29 C 19 29 11 37 11 46Z", fill: "none", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: {class: "main", d: "M 29 39 L 23 48 C 23 48 23 48 23 48 H 35 C 36 48 36 48 36 48 L 30 39 C 29 39 29 39 29 39Z", fill: "none", stroke: "black", 'stroke-width': "2" }}, 
                                
          // рпн
          {type: "line", attr: {class: "main", x1: "3", y1: "50", x2: "57", y2: "20", stroke: "black", 'stroke-width': "2", 'marker-end':"url(#arrow-fill)"}},   
          {type: "text", attr: {x: "45", y: "42", class: "small"}, textContent: "φ"},
        ]
      },
      { 
        attr: {id: "Multitransform"}, //Трансформатор многообмоточный с расщепленной обмоткой НН
        content: [
          {type: "path", attr: {class: "main", d: "M 23 17 C 23 26 30 33 39 33 C 48 33 55 26 55 17 C 55 8 48 1 39 1 C 30 1 23 8 23 17 Z", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: {class: "main", d: "M 43 32 C 43 41 50 48 59 48 C 68 48 75 41 75 32 C 75 23 68 16 59 16 C 50 16 43 23 43 32 Z", fill: "none", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: {class: "main", d: "M 23 46 C 23 55 30 62 39 62 C 48 62 55 55 55 46 C 55 37 48 30 39 30 C 30 30 23 37 23 46 Z", fill: "none", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: {class: "main", d: "M 1 31 C 1 40 8 47 17 47 C 26 47 33 40 33 31 C 33 22 26 15 17 15 C 8 15 1 22 1 31 Z", fill: "none", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: {class: "main", d: "M 35 12 L 39 15 M 39 15 L 43 12 M 39 15 V 18 V 21", fill: "none", stroke: "black", 'stroke-width': "2" }}, 
          {type: "path", attr: {class: "main", d: "M 45 16 L 44 16 L 42 16 L 40 16", fill: "none", stroke: "black", 'stroke-width': "2" }}, 
          {type: "path", attr: {class: "main", d: "M 7 27 L 11 30 M 11 30 L 15 27 M 11 30 V 33 V 36", fill: "none", stroke: "black", 'stroke-width': "2" }}, 
          {type: "path", attr: {class: "main", d: "M 17 31 L 16 31 L 14 31 L 12 31", fill: "none", stroke: "black", 'stroke-width': "2" }}, 
          {type: "path", attr: {class: "main", d: "M 58 29 L 62 32 M 62 32 L 66 29 M 62 32 V 35 V 38", fill: "none", stroke: "black", 'stroke-width': "2" }}, 
          {type: "path", attr: {class: "main", d: "M 68 33 L 67 33 L 65 33 L 63 33", fill: "none", stroke: "black", 'stroke-width': "2" }}, 
          {type: "path", attr: {class: "main", d: "M 39 41 L 33 50 C 33 50 33 50 34 50 H 45 C 45 50 46 50 45 50 L 40 41 C 40 41 39 41 39 41 Z", fill: "none", stroke: "black", 'stroke-width': "2" }}, 
        ]
      },
      { 
        attr: {id: "Multitransform-snnn"}, //Трансформатор многообмоточный с расщепленной обмоткой СН НН 
        content: [
          {type: "path", attr: {class: "main", d: "M 29 17 C 29 26 36 33 45 33 C 54 33 61 26 61 17 C 61 8 54 1 45 1 C 36 1 29 8 29 17 Z", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: {class: "main", d: "M 57 18 C 57 27 64 34 73 34 C 82 34 89 27 89 18 C 89 9 82 2 73 2 C 64 2 57 9 57 18 Z", fill: "none", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: {class: "main", d: "M 14 42 C 14 51 21 58 30 58 C 39 58 46 51 46 42 C 46 33 39 26 30 26 C 21 26 14 33 14 42 Z", fill: "none", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: {class: "main", d: "M 42 42 C 42 51 49 58 58 58 C 67 58 74 51 74 42 C 74 33 67 26 58 26 C 49 26 42 33 42 42 Z", fill: "none", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: {class: "main", d: "M 1 17 C 1 26 8 33 17 33 C 26 33 33 26 33 17 C 33 8 26 1 17 1 C 8 1 1 8 1 17 Z", fill: "none", stroke: "black", 'stroke-width': "2" }}, 
          {type: "path", attr: {class: "main", d: "M 41 12 L 45 15 M 45 15 L 49 12 M 45 15 V 18 V 21", fill: "none", stroke: "black", 'stroke-width': "2" }}, 
          {type: "path", attr: {class: "main", d: "M 51 16 L 50 16 L 48 16 L 46 16", fill: "none", stroke: "black", 'stroke-width': "2" }}, 
          {type: "path", attr: {class: "main", d: "M 12 12 L 16 15 M 16 15 L 20 12 M 16 15 V 18 V 21", fill: "none", stroke: "black", 'stroke-width': "2" }}, 
          {type: "path", attr: {class: "main", d: "M 22 16 L 21 16 L 19 16 L 17 16", fill: "none", stroke: "black", 'stroke-width': "2" }}, 
          {type: "path", attr: {class: "main", d: "M 69 12 L 73 15 M 73 15 L 77 12 M 73 15 V 18 V 21", fill: "none", stroke: "black", 'stroke-width': "2" }}, 
          {type: "path", attr: {class: "main", d: "M 79 16 L 78 16 L 76 16 L 74 16", fill: "none", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: {class: "main", d: "M 60 37 L 54 46 C 54 46 54 46 55 46 H 66 C 66 46 67 46 66 46 L 61 37 C 61 37 60 37 60 37 Z", fill: "none", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: {class: "main", d: "M 27 36 L 21 45 C 21 45 21 45 22 45 H 33 C 33 45 34 45 33 45 L 28 36 C 28 36 27 36 27 36 Z", fill: "none", stroke: "black", 'stroke-width': "2" }},  
        ]
      },
      { 
        attr: {id: "Loader"}, //Нагрузка
        content: [
          {type: "line", attr: {class: "main", x1: "29", y1: "0", x2: "29", y2: "20", stroke: "black", 'stroke-width': "2", 'marker-end':"url(#arrow-fill)"}}, 
        ]
      },
      { 
        attr: {id: "inverter-rectifier"}, //Инвертор-выпрямитель ППТ
        content: [
          {type: "path", attr: {class: "main", d: "M 35 8 L 23 15 L 23 2 L 35 8 Z", fill: "black", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: {class: "main", d: "M 24 28 L 36 35 L 36 22 L 24 28 Z", fill: "black", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: {class: "main", d: "M 37 0 V 16", fill: "none", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: {class: "main", d: "M 36 8 H 46 V 18 M 35 29 H 46 V 18 M 46 18 H 58", fill: "none", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: {class: "main", d: "M 23 20 V 36", fill: "none", stroke: "black", 'stroke-width': "2" }}, 
          {type: "path", attr: {class: "main", d: "M 22 8 H 12.5 V 17 M 23 28 H 12 V 17 M 12 17 H 0", fill: "none", stroke: "black", 'stroke-width': "2" }}, 
        ]
      },
      { 
        attr: {id: "cable-socket"}, //Кабельная муфта
        content: [
          {type: "path", attr: {class: "main", d: "M 41 8 L 29 14 L 29 2 L 41 8 Z", fill: "black", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: {class: "main", d: "M 41 8 L 53 8", stroke: "black", 'stroke-width': "2" }},
          {type: "path", attr: {class: "main", d: "M 15 8 L 28 8", stroke: "black", 'stroke-width': "2" }},
        ]
      }, 
      {
  attr: { id: "boiler-pump-on" },
  content: [
    // входной патрубок
    { type: "line", attr: { class: "main", x1: "6", y1: "22", x2: "16", y2: "22", stroke: "#00A000", "stroke-width": "2" } },
    // выходной патрубок
    { type: "line", attr: { class: "main", x1: "44", y1: "22", x2: "54", y2: "22", stroke: "#00A000", "stroke-width": "2" } },
    // корпус насоса (круг)
    { type: "path", attr: {
        class: "main",
        d: "M 16 22 A 14 14 0 1 0 44 22 A 14 14 0 1 0 16 22 Z",
        fill: "none",
        stroke: "#00A000",
        "stroke-width": "2"
    } },
    // стрелка потока внутри круга
    { type: "line", attr: { class: "main", x1: "22", y1: "22", x2: "32", y2: "22", stroke: "#00A000", "stroke-width": "2", "marker-end": "url(#arrow-fill)" } },
    // опора-основание (верхняя перекладина)
    { type: "line", attr: { class: "main", x1: "18", y1: "44", x2: "42", y2: "44", stroke: "#00A000", "stroke-width": "2" } },
    // опора-основание (нижняя перекладина)
    { type: "line", attr: { class: "main", x1: "24", y1: "48", x2: "36", y2: "48", stroke: "#00A000", "stroke-width": "2" } },
    // вертикальная стойка опоры
    { type: "line", attr: { class: "main", x1: "30", y1: "36", x2: "30", y2: "44", stroke: "#00A000", "stroke-width": "2" } }
  ]
},
{
  attr: { id: "boiler-pump-off" },
  content: [
    { type: "line", attr: { class: "main", x1: "6", y1: "22", x2: "16", y2: "22", stroke: "#808080", "stroke-width": "2" } },
    { type: "line", attr: { class: "main", x1: "44", y1: "22", x2: "54", y2: "22", stroke: "#808080", "stroke-width": "2" } },
    { type: "path", attr: {
        class: "main",
        d: "M 16 22 A 14 14 0 1 0 44 22 A 14 14 0 1 0 16 22 Z",
        fill: "none",
        stroke: "#808080",
        "stroke-width": "2"
    } },
    { type: "line", attr: { class: "main", x1: "22", y1: "22", x2: "32", y2: "22", stroke: "#808080", "stroke-width": "2", "marker-end": "url(#arrow-fill)" } },
    { type: "line", attr: { class: "main", x1: "18", y1: "44", x2: "42", y2: "44", stroke: "#808080", "stroke-width": "2" } },
    { type: "line", attr: { class: "main", x1: "24", y1: "48", x2: "36", y2: "48", stroke: "#808080", "stroke-width": "2" } },
    { type: "line", attr: { class: "main", x1: "30", y1: "36", x2: "30", y2: "44", stroke: "#808080", "stroke-width": "2" } }
  ]
},
{
  attr: { id: "boiler-pressure-relay-novalve-bottom" },
  content: [
    { type: "path", attr: { d: "M 18 15 A 12 12 0 1 0 42 15 A 12 12 0 1 0 18 15 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    { type: "text", attr: { x: "30", y: "19", "text-anchor": "middle", "font-family": "Arial", "font-size": "12", fill: "black" }, textContent: "PS" },
    { type: "line", attr: { x1: "30", y1: "27", x2: "30", y2: "52", stroke: "black", "stroke-width": "2" } },
    { type: "rect", attr: { x: "25", y: "52", width: "10", height: "4", fill: "black", stroke: "black" } }
  ]
},
{
  attr: { id: "boiler-pressure-relay-novalve-right" },
  content: [
    { type: "path", attr: { d: "M 5 30 A 12 12 0 1 0 29 30 A 12 12 0 1 0 5 30 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    { type: "text", attr: { x: "17", y: "34", "text-anchor": "middle", "font-family": "Arial", "font-size": "12", fill: "black" }, textContent: "PS" },
    { type: "line", attr: { x1: "29", y1: "30", x2: "46", y2: "30", stroke: "black", "stroke-width": "2" } },
    { type: "rect", attr: { x: "46", y: "26", width: "4", height: "10", fill: "black", stroke: "black" } }
  ]
},
{
  attr: { id: "boiler-pressure-relay-valve-bottom" },
  content: [
    { type: "path", attr: { d: "M 18 15 A 12 12 0 1 0 42 15 A 12 12 0 1 0 18 15 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    { type: "text", attr: { x: "30", y: "19", "text-anchor": "middle", "font-family": "Arial", "font-size": "12", fill: "black" }, textContent: "PS" },
    { type: "line", attr: { x1: "30", y1: "27", x2: "30", y2: "30", stroke: "black", "stroke-width": "2" } },
    { type: "path", attr: { d: "M 27 30 L 33 30 L 30 38 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 27 46 L 33 46 L 30 38 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 40 34 L 40 42 L 30 38 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 28 38 A 2 2 0 1 0 32 38 A 2 2 0 1 0 28 38 Z", fill: "black", stroke: "none" } },
    { type: "line", attr: { x1: "30", y1: "46", x2: "30", y2: "49", stroke: "black", "stroke-width": "2" } },
    { type: "rect", attr: { x: "25", y: "49", width: "10", height: "4", fill: "black", stroke: "black" } }
  ]
},
{
  attr: { id: "boiler-pressure-relay-valve-right" },
  content: [
    { type: "path", attr: { d: "M 5 30 A 12 12 0 1 0 29 30 A 12 12 0 1 0 5 30 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    { type: "text", attr: { x: "17", y: "34", "text-anchor": "middle", "font-family": "Arial", "font-size": "12", fill: "black" }, textContent: "PS" },
    { type: "line", attr: { x1: "29", y1: "30", x2: "31", y2: "30", stroke: "black", "stroke-width": "2" } },
    { type: "path", attr: { d: "M 31 27 L 31 33 L 39 30 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 47 27 L 47 33 L 39 30 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 34 38 L 44 38 L 39 30 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 37 30 A 2 2 0 1 0 41 30 A 2 2 0 1 0 37 30 Z", fill: "black", stroke: "none" } },
    { type: "line", attr: { x1: "47", y1: "30", x2: "50", y2: "30", stroke: "black", "stroke-width": "2" } },
    { type: "rect", attr: { x: "50", y: "26", width: "4", height: "10", fill: "black", stroke: "black" } }
  ]
},
{
  attr: { id: "boiler-pressure-sensor-novalve-bottom" },
  content: [
    { type: "path", attr: { d: "M 18 15 A 12 12 0 1 0 42 15 A 12 12 0 1 0 18 15 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    { type: "text", attr: { x: "30", y: "19", "text-anchor": "middle", "font-family": "Arial", "font-size": "12", fill: "black" }, textContent: "PE" },
    { type: "line", attr: { x1: "30", y1: "27", x2: "30", y2: "52", stroke: "black", "stroke-width": "2" } },
    { type: "rect", attr: { x: "25", y: "52", width: "10", height: "4", fill: "black", stroke: "black" } }
  ]
},
{
  attr: { id: "boiler-pressure-sensor-novalve-right" },
  content: [
    { type: "path", attr: { d: "M 5 30 A 12 12 0 1 0 29 30 A 12 12 0 1 0 5 30 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    { type: "text", attr: { x: "17", y: "34", "text-anchor": "middle", "font-family": "Arial", "font-size": "12", fill: "black" }, textContent: "PE" },
    { type: "line", attr: { x1: "29", y1: "30", x2: "46", y2: "30", stroke: "black", "stroke-width": "2" } },
    { type: "rect", attr: { x: "46", y: "26", width: "4", height: "10", fill: "black", stroke: "black" } }
  ]
},
{
  attr: { id: "boiler-pressure-sensor-valve-bottom" },
  content: [
    { type: "path", attr: { d: "M 18 15 A 12 12 0 1 0 42 15 A 12 12 0 1 0 18 15 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    { type: "text", attr: { x: "30", y: "19", "text-anchor": "middle", "font-family": "Arial", "font-size": "12", fill: "black" }, textContent: "PE" },
    { type: "line", attr: { x1: "30", y1: "27", x2: "30", y2: "30", stroke: "black", "stroke-width": "2" } },
    { type: "path", attr: { d: "M 27 30 L 33 30 L 30 38 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 27 46 L 33 46 L 30 38 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 40 34 L 40 42 L 30 38 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 28 38 A 2 2 0 1 0 32 38 A 2 2 0 1 0 28 38 Z", fill: "black", stroke: "none" } },
    { type: "line", attr: { x1: "30", y1: "46", x2: "30", y2: "49", stroke: "black", "stroke-width": "2" } },
    { type: "rect", attr: { x: "25", y: "49", width: "10", height: "4", fill: "black", stroke: "black" } }
  ]
},
{
  attr: { id: "boiler-pressure-sensor-valve-right" },
  content: [
    { type: "path", attr: { d: "M 5 30 A 12 12 0 1 0 29 30 A 12 12 0 1 0 5 30 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    { type: "text", attr: { x: "17", y: "34", "text-anchor": "middle", "font-family": "Arial", "font-size": "12", fill: "black" }, textContent: "PE" },
    { type: "line", attr: { x1: "29", y1: "30", x2: "31", y2: "30", stroke: "black", "stroke-width": "2" } },
    { type: "path", attr: { d: "M 31 27 L 31 33 L 39 30 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 47 27 L 47 33 L 39 30 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 34 38 L 44 38 L 39 30 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 37 30 A 2 2 0 1 0 41 30 A 2 2 0 1 0 37 30 Z", fill: "black", stroke: "none" } },
    { type: "line", attr: { x1: "47", y1: "30", x2: "50", y2: "30", stroke: "black", "stroke-width": "2" } },
    { type: "rect", attr: { x: "50", y: "26", width: "4", height: "10", fill: "black", stroke: "black" } }
  ]
},
{
  attr: { id: "boiler-temperature-sensor-bottom" },
  content: [
    { type: "path", attr: { d: "M 18 15 A 12 12 0 1 0 42 15 A 12 12 0 1 0 18 15 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    { type: "text", attr: { x: "30", y: "19", "text-anchor": "middle", "font-family": "Arial", "font-size": "12", fill: "black" }, textContent: "TE" },
    { type: "line", attr: { x1: "30", y1: "27", x2: "30", y2: "52", stroke: "black", "stroke-width": "2" } },
    { type: "rect", attr: { x: "25", y: "52", width: "10", height: "4", fill: "black", stroke: "black" } }
  ]
},
{
  attr: { id: "boiler-temperature-sensor-right" },
  content: [
    { type: "path", attr: { d: "M 5 30 A 12 12 0 1 0 29 30 A 12 12 0 1 0 5 30 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    { type: "text", attr: { x: "17", y: "34", "text-anchor": "middle", "font-family": "Arial", "font-size": "12", fill: "black" }, textContent: "TE" },
    { type: "line", attr: { x1: "29", y1: "30", x2: "46", y2: "30", stroke: "black", "stroke-width": "2" } },
    { type: "rect", attr: { x: "46", y: "26", width: "4", height: "10", fill: "black", stroke: "black" } }
  ]
},
{
  attr: { id: "boiler-manometer-bottom" },
  content: [
    { type: "path", attr: { d: "M 18 15 A 12 12 0 1 0 42 15 A 12 12 0 1 0 18 15 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    { type: "text", attr: { x: "30", y: "19", "text-anchor": "middle", "font-family": "Arial", "font-size": "12", fill: "black" }, textContent: "PI" },
    { type: "line", attr: { x1: "30", y1: "27", x2: "30", y2: "30", stroke: "black", "stroke-width": "2" } },
    { type: "path", attr: { d: "M 27 30 L 33 30 L 30 38 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 27 46 L 33 46 L 30 38 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 40 34 L 40 42 L 30 38 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 28 38 A 2 2 0 1 0 32 38 A 2 2 0 1 0 28 38 Z", fill: "black", stroke: "none" } },
    { type: "line", attr: { x1: "30", y1: "46", x2: "30", y2: "49", stroke: "black", "stroke-width": "2" } },
    { type: "rect", attr: { x: "25", y: "49", width: "10", height: "4", fill: "black", stroke: "black" } }
  ]
},
{
  attr: { id: "boiler-manometer-right" },
  content: [
    { type: "path", attr: { d: "M 18 15 A 12 12 0 1 0 42 15 A 12 12 0 1 0 18 15 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    { type: "text", attr: { x: "30", y: "19", "text-anchor": "middle", "font-family": "Arial", "font-size": "12", fill: "black" }, textContent: "PI" },
    { type: "line", attr: { x1: "30", y1: "27", x2: "30", y2: "30", stroke: "black", "stroke-width": "2" } },
    { type: "path", attr: { d: "M 27 30 L 33 30 L 30 38 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 27 46 L 33 46 L 30 38 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 40 34 L 40 42 L 30 38 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 28 38 A 2 2 0 1 0 32 38 A 2 2 0 1 0 28 38 Z", fill: "black", stroke: "none" } },
    { type: "line", attr: { x1: "30", y1: "46", x2: "30", y2: "52", stroke: "black", "stroke-width": "2" } },
    { type: "line", attr: { x1: "30", y1: "52", x2: "56", y2: "52", stroke: "black", "stroke-width": "2" } },
    { type: "rect", attr: { x: "56", y: "47", width: "4", height: "10", fill: "black", stroke: "black" } }
  ]
},
{
  attr: { id: "boiler-manometer-left" },
  content: [
    { type: "path", attr: { d: "M 18 15 A 12 12 0 1 0 42 15 A 12 12 0 1 0 18 15 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    { type: "text", attr: { x: "30", y: "19", "text-anchor": "middle", "font-family": "Arial", "font-size": "12", fill: "black" }, textContent: "PI" },
    { type: "line", attr: { x1: "30", y1: "27", x2: "30", y2: "30", stroke: "black", "stroke-width": "2" } },
    { type: "path", attr: { d: "M 27 30 L 33 30 L 30 38 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 27 46 L 33 46 L 30 38 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 20 34 L 20 42 L 30 38 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 28 38 A 2 2 0 1 0 32 38 A 2 2 0 1 0 28 38 Z", fill: "black", stroke: "none" } },
    { type: "line", attr: { x1: "30", y1: "46", x2: "30", y2: "52", stroke: "black", "stroke-width": "2" } },
    { type: "line", attr: { x1: "30", y1: "52", x2: "4", y2: "52", stroke: "black", "stroke-width": "2" } },
    { type: "rect", attr: { x: "0", y: "47", width: "4", height: "10", fill: "black", stroke: "black" } }
  ]
},
{
  attr: { id: "boiler-thermometer-bottom" },
  content: [
    { type: "path", attr: { d: "M 18 15 A 12 12 0 1 0 42 15 A 12 12 0 1 0 18 15 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    { type: "text", attr: { x: "30", y: "19", "text-anchor": "middle", "font-family": "Arial", "font-size": "12", fill: "black" }, textContent: "TI" },
    { type: "line", attr: { x1: "30", y1: "27", x2: "30", y2: "49", stroke: "black", "stroke-width": "2" } },
    { type: "rect", attr: { x: "25", y: "49", width: "10", height: "4", fill: "black", stroke: "black" } }
  ]
},
{
  attr: { id: "boiler-thermometer-right" },
  content: [
    { type: "path", attr: { d: "M 5 30 A 12 12 0 1 0 29 30 A 12 12 0 1 0 5 30 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    { type: "text", attr: { x: "17", y: "34", "text-anchor": "middle", "font-family": "Arial", "font-size": "12", fill: "black" }, textContent: "TI" },
    { type: "line", attr: { x1: "29", y1: "30", x2: "46", y2: "30", stroke: "black", "stroke-width": "2" } },
    { type: "rect", attr: { x: "46", y: "26", width: "4", height: "10", fill: "black", stroke: "black" } }
  ]
},
{
  attr: { id: "boiler-thermometer-left" },
  content: [
    { type: "path", attr: { d: "M 31 30 A 12 12 0 1 0 55 30 A 12 12 0 1 0 31 30 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    { type: "text", attr: { x: "43", y: "34", "text-anchor": "middle", "font-family": "Arial", "font-size": "12", fill: "black" }, textContent: "TI" },
    { type: "line", attr: { x1: "31", y1: "30", x2: "14", y2: "30", stroke: "black", "stroke-width": "2" } },
    { type: "rect", attr: { x: "10", y: "26", width: "4", height: "10", fill: "black", stroke: "black" } }
  ]
},
{
  attr: { id: "boiler-manometer-relay" },
  content: [
    // круг PI (сдвинут влево на 10)
    { type: "path", attr: { d: "M 8 15 A 12 12 0 1 0 32 15 A 12 12 0 1 0 8 15 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    { type: "text", attr: { x: "20", y: "19", "text-anchor": "middle", "font-family": "Arial", "font-size": "12", fill: "black" }, textContent: "PI" },
    // линия до крана
    { type: "line", attr: { x1: "20", y1: "27", x2: "20", y2: "30", stroke: "black", "stroke-width": "2" } },
    // кран
    { type: "path", attr: { d: "M 17 30 L 23 30 L 20 38 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 17 46 L 23 46 L 20 38 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 30 34 L 30 42 L 20 38 Z", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    { type: "path", attr: { d: "M 18 38 A 2 2 0 1 0 22 38 A 2 2 0 1 0 18 38 Z", fill: "black", stroke: "none" } },
    // линия после крана + штуцер до границы
    { type: "line", attr: { x1: "20", y1: "46", x2: "20", y2: "56", stroke: "black", "stroke-width": "2" } },
    { type: "rect", attr: { x: "15", y: "56", width: "10", height: "4", fill: "black", stroke: "black" } },
    // вывод от центра основания правого треугольника
    { type: "line", attr: { x1: "30", y1: "38", x2: "45", y2: "38", stroke: "black", "stroke-width": "2" } },
    { type: "line", attr: { x1: "45", y1: "38", x2: "45", y2: "27", stroke: "black", "stroke-width": "2" } },
    // круг PS
    { type: "path", attr: { d: "M 33 15 A 12 12 0 1 0 57 15 A 12 12 0 1 0 33 15 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    { type: "text", attr: { x: "45", y: "19", "text-anchor": "middle", "font-family": "Arial", "font-size": "12", fill: "black" }, textContent: "PS" }
  ]
},
{
  attr: { id: "boiler-pds" },
  content: [
    { type: "path", attr: { d: "M 5 15 A 10 10 0 1 0 25 15 A 10 10 0 1 0 5 15 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    { type: "text", attr: { x: "15", y: "18", "text-anchor": "middle", "font-family": "Arial", "font-size": "9", fill: "black" }, textContent: "PDS" }
  ]
},
{
  attr: { id: "boiler-burner" },
  content: [
    { type: "path", attr: {
        d: "M 30 20 A 30 30 0 1 0 59 41 L 90 41 L 90 20 Z",
        fill: "none",
        stroke: "black",
        "stroke-width": "2"
    } }
  ]
},
{
  attr: { id: "boiler-shutter" },
  content: [
    // окружность электропривода
    { type: "path", attr: { d: "M 20 15 A 10 10 0 1 0 40 15 A 10 10 0 1 0 20 15 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    // тильда ~ внутри окружности
    { type: "path", attr: { d: "M 25 15 Q 27.5 12 30 15 Q 32.5 18 35 15", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    // шток
    { type: "line", attr: { x1: "30", y1: "25", x2: "30", y2: "40", stroke: "black", "stroke-width": "2" } },
    // левый треугольник (вершина вправо)
    { type: "path", attr: { d: "M 20 35 L 20 45 L 30 40 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    // правый треугольник (вершина влево)
    { type: "path", attr: { d: "M 40 35 L 40 45 L 30 40 Z", fill: "none", stroke: "black", "stroke-width": "2" } }
  ]
},
{
  attr: { id: "boiler-threeway-valve" },
  content: [
    // окружность электропривода
    { type: "path", attr: { d: "M 20 15 A 10 10 0 1 0 40 15 A 10 10 0 1 0 20 15 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    // тильда ~ внутри окружности
    { type: "path", attr: { d: "M 25 15 Q 27.5 12 30 15 Q 32.5 18 35 15", fill: "none", stroke: "black", "stroke-width": "1.5" } },
    // шток
    { type: "line", attr: { x1: "30", y1: "25", x2: "30", y2: "38", stroke: "black", "stroke-width": "2" } },
    // левый треугольник
    { type: "path", attr: { d: "M 20 33 L 20 43 L 30 38 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    // правый треугольник
    { type: "path", attr: { d: "M 40 33 L 40 43 L 30 38 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    // нижний треугольник
    { type: "path", attr: { d: "M 25 48 L 35 48 L 30 38 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    // штрих у основания левого треугольника
    { type: "line", attr: { x1: "17", y1: "31", x2: "17", y2: "45", stroke: "black", "stroke-width": "1" } },
    // штрих у основания правого треугольника
    { type: "line", attr: { x1: "43", y1: "31", x2: "43", y2: "45", stroke: "black", "stroke-width": "1" } },
    // штрих у основания нижнего треугольника
    { type: "line", attr: { x1: "23", y1: "51", x2: "37", y2: "51", stroke: "black", "stroke-width": "1" } }
  ]
},
{
  attr: { id: "boiler-solenoid-valve" },
  content: [
    // прямоугольник соленоида
    { type: "rect", attr: { x: "20", y: "7", width: "20", height: "16", fill: "none", stroke: "black", "stroke-width": "2" } },
    // буква S внутри
    { type: "text", attr: { x: "30", y: "19", "text-anchor": "middle", "font-family": "Arial", "font-size": "12", fill: "black" }, textContent: "S" },
    // шток
    { type: "line", attr: { x1: "30", y1: "23", x2: "30", y2: "38", stroke: "black", "stroke-width": "2" } },
    // левый треугольник
    { type: "path", attr: { d: "M 20 33 L 20 43 L 30 38 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    // правый треугольник
    { type: "path", attr: { d: "M 40 33 L 40 43 L 30 38 Z", fill: "none", stroke: "black", "stroke-width": "2" } }
  ]
},
{
  attr: { id: "boiler-flow-meter" },
  content: [
    // корпус — окружность
    { type: "path", attr: { d: "M 5 15 A 10 10 0 1 0 25 15 A 10 10 0 1 0 5 15 Z", fill: "none", stroke: "black", "stroke-width": "2" } },
    // верхний луч «галочки»
    { type: "line", attr: { x1: "5", y1: "15", x2: "22", y2: "8", stroke: "black", "stroke-width": "1" } },
    // нижний луч «галочки»
    { type: "line", attr: { x1: "5", y1: "15", x2: "22", y2: "22", stroke: "black", "stroke-width": "1" } }
  ]
},
    ]

    markers.forEach(it => {
      let marker = UISVGGraph.markerAtPatch(it)
      definitions.appendChild(marker)
    })
    groups.forEach(it => {
      let g = UISVGGraph.groupAt(it)
      definitions.appendChild(g)
    })
    
    return element
  }
}