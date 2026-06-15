/**
 *   Java Script
 *	date: 01.08.2024
 *	4Z  Application
 *   Ladger Module
 *   (c) Copyright: 2022-2024, Autor: Klimentiev Dmitry Vladimirovich
 *   email: dvklimentiev@gmail.com tel: +79058373107
 *   All right reserved
 */
import LadgerFilter from './LadgerFilter.js'
import DatasetProxy from 'Core/dataset-proxy/DatasetProxy.js'
import AJWSQuery from '@/core/networkLayer/wss/AJWSQuery'
import GCache from '@/core/cache/CacheManager'

const LEDGER_REPORT_TTL = 5 * 60 * 1000

export default class LadgerManager {
  constructor(ajwsx) {
    if (!(ajwsx instanceof AJWSQuery)) throw new Error('Invalid parameter type')
    this.connector = ajwsx
  }

  queryCached(type, request, ttl = LEDGER_REPORT_TTL) {
    const cacheKey = GCache.makeKey(type, request)

    const cached = GCache.get(cacheKey)
    if (cached) {
      console.log('[cache hit]', type, request) // проверка кэша
      return Promise.resolve(cached)
    }

    console.log('[cache miss]', type, request) // проверка кэша

    return new Promise((resolve, reject) => {
      this.connector.query(type, request, (result) => {
        if (result?.error ?? !result) {
          reject(result?.error)
          return
        }

        GCache.set(cacheKey, result.responseData, ttl)
        resolve(result.responseData)
      })
    })
  }

  current(ids, callback) {
    let request = new LadgerFilter({ ids: ids })
    this.connector.query('ledger.current.get', request, (result) => {
      if (typeof callback === 'function') callback(result)
    })
  }

  /**
   * Возвращает кросс таблицу дата/параметр текущих значений
   * в пределах указанного интервала времени
   * с фазовой синхраонизацией данных для указанного периода (частоты),
   * без синхронизирующего отсчета времени
   * @param {DatasetProxy} request Настройки фильтра данных.
   * @return {Promise<{Array.<{time: string, *[id: value<string>]}>}>}
   */

  async crossValues(request) {
    if (!(request instanceof DatasetProxy))
      throw new Error('Invalid parameter proxy')

    return this.queryCached('ledger.values.cross', request)
  }

  /**
   * Возвращает кросс-таблицу время/текущие значения из переданного перечня параметров
   * в пределах указанного интервала времени с фазовой синхронизацией и синхронизирующим отсчетом времени
   * @param {DatasetProxy} request Настройки фильтра данных.
   * @return {Array.<{time: string, *[id: value<string>]}>}
   */
  async crossSyncPhasingValues(request) {
    if (!(request instanceof DatasetProxy))
      throw new Error('Invalid parameter proxy')

    return this.queryCached('ledger.values.cross.syncphase', request)
  }

  /**
   * Возвращает кросс-таблицу время/параметры (ТОЛЬКО ЧИСЛОВЫХ ПАРАМЕТРОВ!) усредненных значений для заданного периода (частоты)
   * в пределах указанного интервала времени (без синхронизирующего отсчета времени)
   * @param {DatasetProxy} request Настройки фильтра данных.
   * @return {Array.<{time: string, *[id: value<string>]}>}
   */
  async crossAvgValues(request) {
    if (!(request instanceof DatasetProxy))
      throw new Error('Invalid parameter proxy')
    return this.queryCached('ledger.values.cross.avg', request)
  }

  /**
   * Возвращает кросс-таблицу время/параметры исторических значений для заданного уровня (слоя) реестра
   * в пределах указанного интервала времени (без синхронизирующего отсчета времени)
   * @param {DatasetProxy} request Настройки фильтра данных.
   * @return {Array.<{time: string, *[id: value<string>]}>}
   */
  async getCrossHistoryValues(request) {
    if (!(request instanceof DatasetProxy))
      throw new Error('Invalid parameter proxy')

    return this.queryCached('ledger.history.cross', request)
  }

  /**
   * Возвращает таблицу текущих значений
   * в пределах указанного интервала времени (без синхронизирующего отсчета времени)
   * @param {DatasetProxy} request Настройки фильтра данных.
   * @return {Array.<{time: string, parameter: number, name: string, type: string, value: string}>}
   */
  async getValues(request) {
    if (!(request instanceof DatasetProxy))
      throw new Error('Invalid parameter proxy')

    return this.queryCached('ledger.values.async', request)
  }

  /**
   * Возвращает таблицу аггрегированнных (минимальное, среднее, мааксимальное) значений списка параметров
   * в пределах указанного интервала времени (без синхронизирующего отсчета времени)
   * @param {DatasetProxy} request Настройки фильтра данных.
   * @return {Array.<{time: string, id: number, name: string, type: string, min: number, avg: number, max: number}>}
   */
  async getAggregateValues(request) {
    if (!(request instanceof DatasetProxy))
      throw new Error('Invalid parameter proxy')

    return this.queryCached('ledger.values.aggregate', request)
  }

  send(event, callback) {
    let cData = {}
    if (event instanceof Object) {
      cData = event
    } else if (typeof event == 'string') {
      /** Оставим костыли на свсякий случай */
      cData = { sensorid: 1, parameterid: null, value: null, timeout: 1 }
      switch (event) {
        case 'QFOn':
          cData.parameterid = 29
          cData.value = 1
          break
        case 'QFOff':
          cData.parameterid = 30
          cData.value = 1
          break
        case 'VNOn':
          cData.parameterid = 31
          cData.value = 1
          break
        case 'VNOff':
          cData.parameterid = 32
          cData.value = 1
          break
        case 'ZNOn':
          cData.parameterid = 33
          cData.value = 1
          break
        case 'ZNOff':
          cData.parameterid = 35
          cData.value = 1
          break
      }
    }
    this.connector.query('user.event.send', cData, function (outData) {
      //////ИМЯ API ФУНКЦИИ ИЗМЕНИТЬ!. ladger.event.send???  СИНТАКСИС КОМАНДЫ НАДО ПОМЕНЯТЬ!!!
      if (typeof callback === 'function') callback(outData)
    })
  }
}
