export default class LibraryItem {
  #title
  #year
  #borrowedBy = null

  constructor(title, year) {
    if (new.target === LibraryItem) {
      throw new Error("LibraryItem is abstract and cannot be instantiated directly")
    }

    this.#title = LibraryItem.#validateText(title, "title")
    this.#year = LibraryItem.#validateText(year, "year")
  }

  static #validateText(value, fieldName) {
    const normalizedValue = String(value).trim()

    if (!normalizedValue) {
      throw new Error(`${fieldName} is required`)
    }

    return normalizedValue
  }

  get title() {
    return this.#title
  }

  get year() {
    return this.#year
  }

  get borrowedBy() {
    return this.#borrowedBy
  }

  isAvailable() {
    return this.#borrowedBy === null
  }

  matches(term) {
    return this.#title.toLowerCase().includes(term.toLowerCase())
  }

  borrowBy(user) {
    if (!this.isAvailable()) {
      throw new Error(`"${this.#title}" is already borrowed`)
    }

    this.#borrowedBy = user
  }

  returnBy(user) {
    if (this.#borrowedBy !== user) {
      throw new Error(`"${this.#title}" is not borrowed by this user`)
    }

    this.#borrowedBy = null
  }

  getDescription() {
    return `${this.getType()}: ${this.#title} (${this.#year}) - ${this.getDetails()}`
  }

  getType() {
    throw new Error("Method not implemented")
  }

  getDetails() {
    throw new Error("Method not implemented")
  }
}
