import HistoryLevels from 'Core/ladger/HistoryLevels'


/**
 * @typedef DatasetProxy
 * @param {Array<Int>} ids Массив идентификаторов параметров
 * @param {Array<String>} values Массив формул (преобразований) полей
 * @param {Array<String>} names Массив названий полей
 * @param {HistoryLevels} level  Уровень (слой) реестра DEFAULT: MEDIUM
 * @param {AggregateTypes} aggregate Тип функции агрегирования
 * @param {Float} frequency Период (1/Частота) фазовой синхронизации по времени (в секундах) DEFAULT: 1 
 * @param {Date} dateStart Время начала периода
 * @param {Date} dateFinish Время окончания периода
 * @param {Array<String>} sort Порядок сортировки <optional>
 * @param {Int} page <optional>
 * @param {Int} offset <optional>
 * @param {String} where <optional> reserve
 */

export default class DatasetProxy {
  constructor(data) {
    this.ids = null
    this.values = null
    this.names = null
    this.level = HistoryLevels.MEDIUM
    this.aggregate = null
    this.frequency = null
    this.dateStart = null
    this.dateFinish = null
    this.sort = null
    this.page = 0
    this.offset = null
    this.where = null

    Object.seal(this)
    if (data instanceof Object) this.data = data
  }
}
