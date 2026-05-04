export default class User {
  #name
  #borrowedItems = []

  constructor(name) {
    this.#name = String(name).trim()

    if (!this.#name) {
      throw new Error("name is required")
    }
  }

  get name() {
    return this.#name
  }

  hasBorrowed(item) {
    return this.#borrowedItems.includes(item)
  }

  borrowItem(item) {
    if (this.hasBorrowed(item)) {
      throw new Error(`"${item.title}" is already borrowed by ${this.#name}`)
    }

    this.#borrowedItems.push(item)
  }

  returnItem(item) {
    if (!this.hasBorrowed(item)) {
      throw new Error(`"${item.title}" is not borrowed by ${this.#name}`)
    }

    this.#borrowedItems = this.#borrowedItems.filter((borrowedItem) => borrowedItem !== item)
  }

  getBorrowedItems() {
    return [...this.#borrowedItems]
  }

  getBorrowedItemDescriptions() {
    return this.#borrowedItems.map((item) => item.getDescription())
  }
}
