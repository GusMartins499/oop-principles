import LibraryItem from "./library-item.js"
import User from "./user.js"

export default class Library {
  #items = []

  addItem(item) {
    if (!(item instanceof LibraryItem)) {
      throw new Error("Only library items can be added to the library")
    }

    this.#items.push(item)
  }

  getItems() {
    return [...this.#items]
  }

  getItemDescriptions() {
    return this.#items.map((item) => item.getDescription())
  }

  findByTitle(term) {
    return this.#items.filter((item) => item.matches(term))
  }

  findAvailableByTitle(term) {
    return this.findByTitle(term).filter((item) => item.isAvailable())
  }

  borrowItem(term, user) {
    if (!(user instanceof User)) {
      throw new Error("A valid user is required")
    }

    const item = this.findAvailableByTitle(term)[0]

    if (!item) {
      throw new Error("Available item not found")
    }

    return this.borrowSelectedItem(item, user)
  }

  borrowSelectedItem(item, user) {
    if (!(user instanceof User)) {
      throw new Error("A valid user is required")
    }

    if (!(item instanceof LibraryItem)) {
      throw new Error("A valid library item is required")
    }

    item.borrowBy(user)
    user.borrowItem(item)

    return item
  }

  returnItem(term, user) {
    if (!(user instanceof User)) {
      throw new Error("A valid user is required")
    }

    const item = this.findByTitle(term).find((libraryItem) => libraryItem.borrowedBy === user)

    if (!item) {
      throw new Error("Borrowed item not found for this user")
    }

    item.returnBy(user)
    user.returnItem(item)

    return item
  }

  returnSelectedItem(item, user) {
    if (!(user instanceof User)) {
      throw new Error("A valid user is required")
    }

    if (!(item instanceof LibraryItem)) {
      throw new Error("A valid library item is required")
    }

    item.returnBy(user)
    user.returnItem(item)

    return item
  }
}
