export default class Team {
    constructor (...characters) {
        this.characters = characters;
    }

    *[Symbol.iterator]() {
        for(const char of this.characters) {
            yield char
        }
    }
}