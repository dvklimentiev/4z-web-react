export class VHistoryExeption extends Error {
    constructor(message) {
        super(message)
    }
}

export class VSNSuchElementException extends VHistoryExeption {
    constructor(message) {
        super(message)
    }
}

export class VSIlligalValueException extends VHistoryExeption {
    constructor(message) {
        super(message)
    }
}
export class VHistoryWrongStructureItemException extends VHistoryExeption {
    constructor(message) {
        super(message)
    }
}