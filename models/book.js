import LibraryItem from "./library-item.js"

export default class Book extends LibraryItem {
  #author

  constructor(title, year, author) {
    super(title, year)
    this.#author = String(author).trim()

    if (!this.#author) {
      throw new Error("author is required")
    }
  }

  getType() {
    return "Book"
  }

  getDetails() {
    return this.#author
  }
}
