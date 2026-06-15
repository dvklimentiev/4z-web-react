import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'

export default class ArchiveManager {
  constructor(ajwsx) {
    if (!(ajwsx instanceof AJWSQuery)) throw Error('Invalid parameter type')
    this.connector = ajwsx
  }
  find(filter, callback) {
    callback({
      listener: 'func.671a4a97263eeac4',
      responseData: [
        {
          id: 13,
          parent: null,
          path: '13',
          name: 'Main Schema 0',
          description: '111 222 111',
        },
        {
          id: 33,
          parent: 13,
          path: '13.33',
          name: 'Новя схема 111',
          description: 'Новая схема с метаданными\nРедактированная 1',
        },
      ],
      type: 'response',
    })
    // this.connector.query("schemes.find", filter, (result) => {
    // 	if (typeof callback === "function") callback(result)
    // })
  }
  get(id, callback) {
    callback({
      type: 'response',
      responseData: [
        {
          parent: null,
          id: 13,
          unit: 1,
          create: '2024-06-02T21:00:00.000Z',
          update: '2024-10-26T06:55:04.000Z',
          author_id: 1,
          author_name: 'Климентьев Дмитрий123',
          author_email: 'dvklimentiev@gmail.com',
          author_job: null,
          name: 'Main Schema 0',
          description: '111 222 111',
          data: '{"nodes": [{"type": "NodeCell", "frame": {"x": 116, "y": 45, "width": 150, "height": 375}, "parameters": {"id": {"type": "string", "value": "", "export": false, "caption": {"en": "ID", "ru": "ID"}}, "name": {"type": "string", "value": "NodeCell_1", "export": false, "caption": {"en": "Name", "ru": "Имя"}}, "roll": {"type": "boolean", "value": false, "export": true, "caption": {"en": "Roll", "ru": "Тележка"}}, "blade": {"type": "boolean", "value": false, "export": true, "caption": {"en": "Blade", "ru": "Заземление"}}, "switch": {"type": "boolean", "value": false, "export": true, "caption": {"en": "Switch", "ru": "Выключатель"}}, "elevation": {"max": 99, "min": 1, "type": "int", "value": 9, "export": false, "caption": {"en": "Elevation", "ru": "Подъем"}}}}, {"type": "ControllTile", "frame": {"x": 299, "y": 45, "width": 250, "height": 125}, "parameters": {"id": {"type": "string", "value": "915129bc-c1d8-471a-b5e0-e5254496c070", "export": false, "caption": {"en": "ID", "ru": "ID"}}, "name": {"type": "string", "value": "ControllTile_2", "export": false, "caption": {"en": "Name", "ru": "Имя"}}, "value": {"type": "string", "value": "0", "export": true, "caption": "Value"}, "caption": {"type": "string", "value": "Вакуумный выключатель", "export": false, "caption": "Caption"}, "elevation": {"max": 99, "min": 1, "type": "int", "value": 9, "export": false, "caption": {"en": "Elevation", "ru": "Подъем"}}, "parameter": {"type": "string", "value": "Pr", "export": false, "caption": "Parmeter"}}}, {"type": "ControllTile", "frame": {"x": 299, "y": 170, "width": 250, "height": 125}, "parameters": {"id": {"type": "string", "value": "e744fddc-536f-4450-8842-7477d9c00b32", "export": false, "caption": {"en": "ID", "ru": "ID"}}, "name": {"type": "string", "value": "ControllTile_3", "export": false, "caption": {"en": "Name", "ru": "Имя"}}, "value": {"type": "string", "value": "0", "export": true, "caption": "Value"}, "caption": {"type": "string", "value": "Выкатной элемент", "export": false, "caption": "Caption"}, "elevation": {"max": 99, "min": 1, "type": "int", "value": 9, "export": false, "caption": {"en": "Elevation", "ru": "Подъем"}}, "parameter": {"type": "string", "value": "Pr", "export": false, "caption": "Parmeter"}}}, {"type": "ControllTile", "frame": {"x": 299, "y": 295, "width": 250, "height": 125}, "parameters": {"id": {"type": "string", "value": "d828d2b0-5a59-4048-b09c-89e2e3b96116", "export": false, "caption": {"en": "ID", "ru": "ID"}}, "name": {"type": "string", "value": "ControllTile_4", "export": false, "caption": {"en": "Name", "ru": "Имя"}}, "value": {"type": "string", "value": "0", "export": true, "caption": "Value"}, "caption": {"type": "string", "value": "Заземляющий нож", "export": false, "caption": "Caption"}, "elevation": {"max": 99, "min": 1, "type": "int", "value": 9, "export": false, "caption": {"en": "Elevation", "ru": "Подъем"}}, "parameter": {"type": "string", "value": "Pr", "export": false, "caption": "Parmeter"}}}, {"type": "Label", "frame": {"x": 121, "y": 476, "width": 100, "height": 30}, "parameters": {"id": {"type": "string", "value": "63c18918-aa5b-4e2d-b22e-babe76f48f27", "export": false, "caption": {"en": "ID", "ru": "ID"}}, "name": {"type": "string", "value": "Label_5", "export": false, "caption": {"en": "Name", "ru": "Имя"}}, "bgColor": {"type": "string", "value": "#ffffff", "export": false, "caption": {"en": "Background", "ru": "Фон"}}, "caption": {"type": "string", "value": "Label", "export": true, "caption": {"en": "Caption", "ru": "Заголовок"}}, "textSize": {"max": 32, "min": 6, "type": "int", "value": 13, "export": false, "caption": {"en": "Font", "ru": "Шрифт"}}, "elevation": {"max": 99, "min": 1, "type": "int", "value": 9, "export": false, "caption": {"en": "Elevation", "ru": "Подъем"}}, "textColor": {"type": "string", "value": "#0985ff", "export": false, "caption": {"en": "Color", "ru": "Цвет"}}}}, {"type": "TextEdit", "frame": {"x": 121, "y": 506, "width": 120, "height": 25}, "parameters": {"id": {"type": "string", "value": "3a34f9ca-37c9-42e8-be20-ba8e1336a3dd", "export": false, "caption": {"en": "ID", "ru": "ID"}}, "name": {"type": "string", "value": "TextEdit_6", "export": false, "caption": {"en": "Name", "ru": "Имя"}}, "text": {"type": "string", "value": "Text", "export": true, "caption": {"en": "Text", "ru": "Текст"}}, "elevation": {"max": 99, "min": 1, "type": "int", "value": 9, "export": false, "caption": {"en": "Elevation", "ru": "Подъем"}}}}, {"type": "Button", "frame": {"x": 121, "y": 531, "width": 90, "height": 25}, "parameters": {"id": {"type": "string", "value": "3edc3577-59d3-4124-b93e-b8fb8351a69c", "export": false, "caption": {"en": "ID", "ru": "ID"}}, "name": {"type": "string", "value": "Button_7", "export": false, "caption": {"en": "Name", "ru": "Имя"}}, "bgColor": {"type": "string", "value": "#0985ff", "export": false, "caption": {"en": "Background", "ru": "Фон"}}, "caption": {"type": "string", "value": "Button", "export": true, "caption": {"en": "Caption", "ru": "Заголовок"}}, "disabled": {"type": "boolean", "value": false, "export": true, "caption": {"en": "Disabled", "ru": "Запрещено"}}, "textSize": {"max": 32, "min": 6, "type": "int", "value": 13, "export": false, "caption": {"en": "Font", "ru": "Шрифт"}}, "elevation": {"max": 99, "min": 1, "type": "int", "value": 9, "export": false, "caption": {"en": "Elevation", "ru": "Подъем"}}, "textColor": {"type": "string", "value": "#FFF", "export": false, "caption": {"en": "Color", "ru": "Цвет"}}}}, {"type": "MeasuringTile", "frame": {"x": 563, "y": 76, "width": 180, "height": 125}, "parameters": {"id": {"type": "string", "value": "90c27532-5da3-4559-a086-995ca33c023b", "export": false, "caption": {"en": "ID", "ru": "ID"}}, "name": {"type": "string", "value": "MeasuringTile_8", "export": false, "caption": {"en": "Name", "ru": "Имя"}}, "unit": {"type": "string", "value": "V", "export": false, "caption": {"en": "Unit", "ru": "Ед. изм."}}, "value": {"type": "string", "value": "0.0", "export": true, "caption": {"en": "Value", "ru": "Значение"}}, "symbol": {"type": "string", "value": "Ua", "export": false, "caption": {"en": "Symbol", "ru": "Символ"}}, "elevation": {"max": 99, "min": 1, "type": "int", "value": 9, "export": false, "caption": {"en": "Elevation", "ru": "Подъем"}}, "parameter": {"type": "string", "value": "Voltage A", "export": false, "caption": {"en": "Parmeter", "ru": "Параметр"}}}}, {"type": "RealtimeChart", "frame": {"x": 637, "y": 219, "width": 421, "height": 299}, "parameters": {"id": {"type": "string", "value": "1d014f25-87d0-4c8b-9e3c-7e2a5b173145", "export": false, "caption": {"en": "ID", "ru": "ID"}}, "name": {"type": "string", "value": "RealtimeChart_9", "export": false, "caption": {"en": "Name", "ru": "Имя"}}, "value": {"type": "string", "value": "0.0", "export": true, "caption": {"en": "Value", "ru": "Значение"}}, "elevation": {"max": 99, "min": 1, "type": "int", "value": 9, "export": false, "caption": {"en": "Elevation", "ru": "Подъем"}}}}, {"type": "Indicator", "frame": {"x": 575, "y": 25, "width": 100, "height": 30}, "parameters": {"id": {"type": "string", "value": "a01f6e68-0eae-4332-945b-22fb98949690", "export": false, "caption": {"en": "ID", "ru": "ID"}}, "name": {"type": "string", "value": "Indicator_10", "export": false, "caption": {"en": "Name", "ru": "Имя"}}, "bgColor": {"type": "string", "value": "#52be80", "export": false, "caption": {"en": "Background", "ru": "Фон"}}, "caption": {"type": "string", "value": "Indicator", "export": true, "caption": {"en": "Caption", "ru": "Заголовок"}}, "disabled": {"type": "boolean", "value": false, "export": true, "caption": {"en": "Disabled", "ru": "Выключено"}}, "textSize": {"max": 32, "min": 6, "type": "int", "value": 13, "export": false, "caption": {"en": "Font", "ru": "Шрифт"}}, "elevation": {"max": 99, "min": 1, "type": "int", "value": 9, "export": false, "caption": {"en": "Elevation", "ru": "Подъем"}}, "textColor": {"type": "string", "value": "#fefefe", "export": false, "caption": {"en": "Color", "ru": "Цвет"}}}}], "dataSource": null}',
          proxy:
            '{"Button_7": {"name": "Button_7", "incoming": [], "outgoing": [{"type": "PRESS", "value": 1, "parameterId": 20}]}, "Indicator_10": {"name": "Indicator_10", "incoming": [{"type": "boolean", "parameter": "disabled", "parameterId": 19}], "outgoing": []}, "MeasuringTile_8": {"name": "MeasuringTile_8", "incoming": [{"type": "string", "parameter": "value", "parameterId": 13}], "outgoing": []}, "RealtimeChart_9": {"name": "RealtimeChart_9", "incoming": [{"type": "string", "parameter": "value", "parameterId": 13}], "outgoing": []}}',
          items: [
            {
              parameterId: 31,
              parameter: 'name',
              property: 'Voltage',
              type: 'float',
              unit: 1,
            },
            {
              parameterId: 32,
              parameter: 'name',
              property: 'Voltage',
              type: 'float',
              unit: 1,
            },
            {
              parameterId: 33,
              parameter: 'name',
              property: 'Voltage',
              type: 'float',
              unit: 1,
            },
          ],
        },
        {
          id: 33,
          parent: 13,
          name: 'Новя схема 111',
          description: 'Новая схема с метаданными\nРедактированная 1',
          unit: 1,
          create: '2024-06-02T21:00:00.000Z',
          update: '2024-10-26T06:55:04.000Z',
          author_id: 1,
          author_name: 'Климентьев Дмитрий123',
          author_email: 'dvklimentiev@gmail.com',
          author_job: null,
          description: '111 222 111',
          data: '{"nodes": [{"type": "NodeCell", "frame": {"x": 116, "y": 45, "width": 150, "height": 375}, "parameters": {"id": {"type": "string", "value": "", "export": false, "caption": {"en": "ID", "ru": "ID"}}, "name": {"type": "string", "value": "NodeCell_1", "export": false, "caption": {"en": "Name", "ru": "Имя"}}, "roll": {"type": "boolean", "value": false, "export": true, "caption": {"en": "Roll", "ru": "Тележка"}}, "blade": {"type": "boolean", "value": false, "export": true, "caption": {"en": "Blade", "ru": "Заземление"}}, "switch": {"type": "boolean", "value": false, "export": true, "caption": {"en": "Switch", "ru": "Выключатель"}}, "elevation": {"max": 99, "min": 1, "type": "int", "value": 9, "export": false, "caption": {"en": "Elevation", "ru": "Подъем"}}}}, {"type": "ControllTile", "frame": {"x": 299, "y": 45, "width": 250, "height": 125}, "parameters": {"id": {"type": "string", "value": "915129bc-c1d8-471a-b5e0-e5254496c070", "export": false, "caption": {"en": "ID", "ru": "ID"}}, "name": {"type": "string", "value": "ControllTile_2", "export": false, "caption": {"en": "Name", "ru": "Имя"}}, "value": {"type": "string", "value": "0", "export": true, "caption": "Value"}, "caption": {"type": "string", "value": "Вакуумный выключатель", "export": false, "caption": "Caption"}, "elevation": {"max": 99, "min": 1, "type": "int", "value": 9, "export": false, "caption": {"en": "Elevation", "ru": "Подъем"}}, "parameter": {"type": "string", "value": "Pr", "export": false, "caption": "Parmeter"}}}, {"type": "ControllTile", "frame": {"x": 299, "y": 170, "width": 250, "height": 125}, "parameters": {"id": {"type": "string", "value": "e744fddc-536f-4450-8842-7477d9c00b32", "export": false, "caption": {"en": "ID", "ru": "ID"}}, "name": {"type": "string", "value": "ControllTile_3", "export": false, "caption": {"en": "Name", "ru": "Имя"}}, "value": {"type": "string", "value": "0", "export": true, "caption": "Value"}, "caption": {"type": "string", "value": "Выкатной элемент", "export": false, "caption": "Caption"}, "elevation": {"max": 99, "min": 1, "type": "int", "value": 9, "export": false, "caption": {"en": "Elevation", "ru": "Подъем"}}, "parameter": {"type": "string", "value": "Pr", "export": false, "caption": "Parmeter"}}}, {"type": "ControllTile", "frame": {"x": 299, "y": 295, "width": 250, "height": 125}, "parameters": {"id": {"type": "string", "value": "d828d2b0-5a59-4048-b09c-89e2e3b96116", "export": false, "caption": {"en": "ID", "ru": "ID"}}, "name": {"type": "string", "value": "ControllTile_4", "export": false, "caption": {"en": "Name", "ru": "Имя"}}, "value": {"type": "string", "value": "0", "export": true, "caption": "Value"}, "caption": {"type": "string", "value": "Заземляющий нож", "export": false, "caption": "Caption"}, "elevation": {"max": 99, "min": 1, "type": "int", "value": 9, "export": false, "caption": {"en": "Elevation", "ru": "Подъем"}}, "parameter": {"type": "string", "value": "Pr", "export": false, "caption": "Parmeter"}}}, {"type": "Label", "frame": {"x": 121, "y": 476, "width": 100, "height": 30}, "parameters": {"id": {"type": "string", "value": "63c18918-aa5b-4e2d-b22e-babe76f48f27", "export": false, "caption": {"en": "ID", "ru": "ID"}}, "name": {"type": "string", "value": "Label_5", "export": false, "caption": {"en": "Name", "ru": "Имя"}}, "bgColor": {"type": "string", "value": "#ffffff", "export": false, "caption": {"en": "Background", "ru": "Фон"}}, "caption": {"type": "string", "value": "Label", "export": true, "caption": {"en": "Caption", "ru": "Заголовок"}}, "textSize": {"max": 32, "min": 6, "type": "int", "value": 13, "export": false, "caption": {"en": "Font", "ru": "Шрифт"}}, "elevation": {"max": 99, "min": 1, "type": "int", "value": 9, "export": false, "caption": {"en": "Elevation", "ru": "Подъем"}}, "textColor": {"type": "string", "value": "#0985ff", "export": false, "caption": {"en": "Color", "ru": "Цвет"}}}}, {"type": "TextEdit", "frame": {"x": 121, "y": 506, "width": 120, "height": 25}, "parameters": {"id": {"type": "string", "value": "3a34f9ca-37c9-42e8-be20-ba8e1336a3dd", "export": false, "caption": {"en": "ID", "ru": "ID"}}, "name": {"type": "string", "value": "TextEdit_6", "export": false, "caption": {"en": "Name", "ru": "Имя"}}, "text": {"type": "string", "value": "Text", "export": true, "caption": {"en": "Text", "ru": "Текст"}}, "elevation": {"max": 99, "min": 1, "type": "int", "value": 9, "export": false, "caption": {"en": "Elevation", "ru": "Подъем"}}}}, {"type": "Button", "frame": {"x": 121, "y": 531, "width": 90, "height": 25}, "parameters": {"id": {"type": "string", "value": "3edc3577-59d3-4124-b93e-b8fb8351a69c", "export": false, "caption": {"en": "ID", "ru": "ID"}}, "name": {"type": "string", "value": "Button_7", "export": false, "caption": {"en": "Name", "ru": "Имя"}}, "bgColor": {"type": "string", "value": "#0985ff", "export": false, "caption": {"en": "Background", "ru": "Фон"}}, "caption": {"type": "string", "value": "Button", "export": true, "caption": {"en": "Caption", "ru": "Заголовок"}}, "disabled": {"type": "boolean", "value": false, "export": true, "caption": {"en": "Disabled", "ru": "Запрещено"}}, "textSize": {"max": 32, "min": 6, "type": "int", "value": 13, "export": false, "caption": {"en": "Font", "ru": "Шрифт"}}, "elevation": {"max": 99, "min": 1, "type": "int", "value": 9, "export": false, "caption": {"en": "Elevation", "ru": "Подъем"}}, "textColor": {"type": "string", "value": "#FFF", "export": false, "caption": {"en": "Color", "ru": "Цвет"}}}}, {"type": "MeasuringTile", "frame": {"x": 563, "y": 76, "width": 180, "height": 125}, "parameters": {"id": {"type": "string", "value": "90c27532-5da3-4559-a086-995ca33c023b", "export": false, "caption": {"en": "ID", "ru": "ID"}}, "name": {"type": "string", "value": "MeasuringTile_8", "export": false, "caption": {"en": "Name", "ru": "Имя"}}, "unit": {"type": "string", "value": "V", "export": false, "caption": {"en": "Unit", "ru": "Ед. изм."}}, "value": {"type": "string", "value": "0.0", "export": true, "caption": {"en": "Value", "ru": "Значение"}}, "symbol": {"type": "string", "value": "Ua", "export": false, "caption": {"en": "Symbol", "ru": "Символ"}}, "elevation": {"max": 99, "min": 1, "type": "int", "value": 9, "export": false, "caption": {"en": "Elevation", "ru": "Подъем"}}, "parameter": {"type": "string", "value": "Voltage A", "export": false, "caption": {"en": "Parmeter", "ru": "Параметр"}}}}, {"type": "RealtimeChart", "frame": {"x": 637, "y": 219, "width": 421, "height": 299}, "parameters": {"id": {"type": "string", "value": "1d014f25-87d0-4c8b-9e3c-7e2a5b173145", "export": false, "caption": {"en": "ID", "ru": "ID"}}, "name": {"type": "string", "value": "RealtimeChart_9", "export": false, "caption": {"en": "Name", "ru": "Имя"}}, "value": {"type": "string", "value": "0.0", "export": true, "caption": {"en": "Value", "ru": "Значение"}}, "elevation": {"max": 99, "min": 1, "type": "int", "value": 9, "export": false, "caption": {"en": "Elevation", "ru": "Подъем"}}}}, {"type": "Indicator", "frame": {"x": 575, "y": 25, "width": 100, "height": 30}, "parameters": {"id": {"type": "string", "value": "a01f6e68-0eae-4332-945b-22fb98949690", "export": false, "caption": {"en": "ID", "ru": "ID"}}, "name": {"type": "string", "value": "Indicator_10", "export": false, "caption": {"en": "Name", "ru": "Имя"}}, "bgColor": {"type": "string", "value": "#52be80", "export": false, "caption": {"en": "Background", "ru": "Фон"}}, "caption": {"type": "string", "value": "Indicator", "export": true, "caption": {"en": "Caption", "ru": "Заголовок"}}, "disabled": {"type": "boolean", "value": false, "export": true, "caption": {"en": "Disabled", "ru": "Выключено"}}, "textSize": {"max": 32, "min": 6, "type": "int", "value": 13, "export": false, "caption": {"en": "Font", "ru": "Шрифт"}}, "elevation": {"max": 99, "min": 1, "type": "int", "value": 9, "export": false, "caption": {"en": "Elevation", "ru": "Подъем"}}, "textColor": {"type": "string", "value": "#fefefe", "export": false, "caption": {"en": "Color", "ru": "Цвет"}}}}], "dataSource": null}',
          proxy:
            '{"Button_7": {"name": "Button_7", "incoming": [], "outgoing": [{"type": "PRESS", "value": 1, "parameterId": 20}]}, "Indicator_10": {"name": "Indicator_10", "incoming": [{"type": "boolean", "parameter": "disabled", "parameterId": 19}], "outgoing": []}, "MeasuringTile_8": {"name": "MeasuringTile_8", "incoming": [{"type": "string", "parameter": "value", "parameterId": 13}], "outgoing": []}, "RealtimeChart_9": {"name": "RealtimeChart_9", "incoming": [{"type": "string", "parameter": "value", "parameterId": 13}], "outgoing": []}}',
          items: [
            {
              parameterId: 31,
              parameter: 'name',
              property: 'Voltage',
              type: 'float',
              unit: 1,
            },
            {
              parameterId: 32,
              parameter: 'name',
              property: 'Voltage',
              type: 'float',
              unit: 1,
            },
            {
              parameterId: 33,
              parameter: 'name',
              property: 'Voltage',
              type: 'float',
              unit: 1,
            },
          ],
        },
      ].find((item) => item.id == id),
      error: null,
      listener: 'func.671e61bb23cfe572',
    })
    // let request = {
    // 	id: parseInt(id),
    // }
    // this.connector.query("schemes.get", request, (result) => {
    // 	if (typeof callback === "function") callback(result)
    // })
  }
  update(id, attr, callback) {
    // let request = {
    // 	id: id,
    // 	attr: attr
    // }
    // this.connector.query("schemes.update", request, (result) => {
    // 	if (typeof callback === "function") callback(result)
    // })
  }
  create(attr, callback) {
    // let request = {
    // 	attr: attr
    // }
    // this.connector.query("schemes.create", request, (result) => {
    // 	if (typeof callback === "function") callback(result)
    // })
  }
  remove(id, callback) {
    // let request = {
    // 	id: id
    // }
    // this.connector.query("schemes.remove", request, (result) => {
    // 	if (typeof callback === "function") callback(result)
    // })
  }
}
