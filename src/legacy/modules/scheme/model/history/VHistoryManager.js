import VHistoryItem from "../history/VHistoryItem.js"
import { VSNSuchElementException, VSIlligalValueException } from './VHistoryException.js'

export default class VHistoryManager {
    constructor() {
        let bundle = this
        bundle.type = "VHistoryManager"
        bundle.tail = null
        bundle.head = null
    }
 
    //добавляет obj в хвост двунаправленной очереди. Возбуждает исключение IllegalStateException, если в очереди ограниченной емкости нет места.
    addLast(historyItem) 
    {
        let bundle = this
        if (!(historyItem instanceof VHistoryItem)) throw new VSIlligalValueException('Illigal \'historyItem\' parameter. Expected VhistoryItem')
        
        if (bundle.tail == null) {
            bundle.head = bundle.tail = historyItem
        } else {
            bundle.tail.next = historyItem 
            historyItem.previous = bundle.tail
            bundle.tail = historyItem
        }
    }
    //возвращает последний элемент двунаправленной очереди. Объект из очереди не удаляется. В случае пустой двунаправленной очереди возбуждает исключения NoSuchElementException.
    getLast() {
        let bundle = this
        if (bundle.tail == null) throw new VSNSuchElementException()
        return bundle.tail 
    }
    //возвращает элемент, находящийся в хвосте двунаправленной очереди, одновременно удаляя его из очереди. Возбуждает исключение NoSuchElementException, если очередь пуста.
    pop() {
        let bundle = this
        let historyItem = bundle.pollLast()
        if (historyItem == null) throw new VSNSuchElementException()
        return historyItem
    }
    
    //добавляет элемент в голову двунаправленной очереди. Если в очереди фиксированного объема нет места, возбуждает исключение IllegalStateException.
    push(historyItem) {
        let bundle = this
        bundle.addLast(historyItem)
    }
    // возвращает элемент, находящийся в голове двунаправленной очереди. Возвращает null, если очередь пуста. Объект из очереди не удаляется.
    slip() {
        let bundle = this
        if (!bundle.tail) {
            console.log("PREVIOUS 0 = ", null)
             return null
        } else if (bundle.tail.previous) {
            let item = bundle.tail
            bundle.tail = bundle.tail.previous
            console.log("PREVIOUS 1 = ", item)
            return item
        } else {
            let item = bundle.tail
            bundle.tail = null
            console.log("PREVIOUS 2 = ", item)
            return item
        }
    }
    // возвращает элемент, находящийся в хвосте двунаправленной очереди. Возвращает null, если очередь пуста. Объект из очереди не удаляется. 
    next() {
        let bundle = this
        console.log("TAIL = ", bundle.tail)
        console.log("TAIL.NEXT = ", bundle.tail ? bundle.tail.next : "null")

        if (bundle.head == null && bundle.tail == null) return null
        else if (bundle.tail == null && bundle.head) {
            bundle.tail = bundle.head
            console.log("NEXT 0 = ", bundle.tail)
            return bundle.tail
        } else if (bundle.tail && !bundle.tail.next)  { 
            console.log("NEXT 1 = ", null)
            return null 
        } else {
            let item = bundle.tail.next
            bundle.tail = item
            console.log("NEXT 2 = ", item)
            return item
        }    
    }
    //возвращает элемент, находящийся в хвосте двунаправленной очереди, одновременно удаляя его из очереди. Возвращает null, если очередь пуста.
    pollLast() {
        let bundle = this
        if (bundle.tail == null) return null
        let historyItem = bundle.tail
        if (bundle.tail.previous) {
            bundle.tail = bundle.tail.previous
            bundle.tail.next = null
            historyItem.previous = null
        } else { 
            bundle.tail = null
        }
        return historyItem
    }
    clear() {
        let bundle = this
        bundle.head = bundle.tail = null
    }
    get size() {
        let bundle = this
        let count = 0
        let cursor = bundle.tail 

        while (cursor) {
            cursor = cursor.previous
            count++
        }
        return count
    }
}