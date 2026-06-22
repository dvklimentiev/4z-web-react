export class VCommandException extends Error {
    constructor(message) {
        super(message)
    }
}

export class VCommandNSuchElementException extends VCommandException {
    constructor(message) {
        super(message)
    }
}

export class VCommandIlligalValueException extends VCommandException {
    constructor(message) {
        super(message)
    }
}
