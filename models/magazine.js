import LibraryItem from "./library-item.js"

export default class Magazine extends LibraryItem {
  #edition

  constructor(title, year, edition) {
    super(title, year)
    this.#edition = String(edition).trim()

    if (!this.#edition) {
      throw new Error("edition is required")
    }
  }

  getType() {
    return "Magazine"
  }

  getDetails() {
    return `${this.#edition} edition`
  }
}
