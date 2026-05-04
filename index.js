import nodeReadline from "node:readline"
import Library from "./models/library.js"
import Book from "./models/book.js"
import Magazine from "./models/magazine.js"
import User from "./models/user.js"

const readline = nodeReadline.createInterface({
  input: process.stdin,
  output: process.stdout
})

const library = new Library()
const user = new User("Gustavo")

function menu() {
  console.log(`
===== LIBRARY =====
1 - Add a book
2 - Add a magazine
3 - List items
4 - Search item
5 - Borrow item
6 - My borrowed items
7 - Return item
0 - Exit | exit
`)
}

function prompt(question) {
  return new Promise((resolve) => readline.question(question, resolve))
}

function printList(title, items) {
  console.log(`\n${title}`)
  console.log(items.length > 0 ? items.join("\n") : "No items found")
}

function printSelectableItems(title, items) {
  console.log(`\n${title}`)
  console.log(items.map((item, index) => `${index + 1} - ${item.getDescription()}`).join("\n"))
}

async function addBook() {
  const title = await prompt("Title: ")
  const year = await prompt("Year: ")
  const author = await prompt("Author: ")

  library.addItem(new Book(title, year, author))
}

async function addMagazine() {
  const title = await prompt("Title: ")
  const year = await prompt("Year: ")
  const edition = await prompt("Edition: ")

  library.addItem(new Magazine(title, year, edition))
}

async function searchItems() {
  const term = await prompt("Find: ")
  const results = library.findByTitle(term)

  printList("Search results (Only the first three match results):", results.map((item) => item.getDescription()))
}

async function borrowItem() {
  const term = await prompt("Borrow an item: ")
  const availableItems = library.findAvailableByTitle(term).slice(0, 3)

  if (availableItems.length === 0) {
    console.log("Available item not found")
    return
  }

  printSelectableItems("Choose an item to borrow:", availableItems)

  const chosenItem = await prompt("Item number: ")
  const selectedItem = availableItems[Number(chosenItem) - 1]

  if (!selectedItem) {
    console.log("Invalid item option")
    return
  }

  const borrowedItem = library.borrowSelectedItem(selectedItem, user)
  console.log(`Borrowed: ${borrowedItem.getDescription()}`)
}

async function returnItem() {
  const borrowedItems = user.getBorrowedItems()

  if (borrowedItems.length === 0) {
    console.log("no borrowed items to return")
    return
  }

  printSelectableItems("Choose an item to return:", borrowedItems)

  const chosenItem = await prompt("Item number: ")
  const selectedItem = borrowedItems[Number(chosenItem) - 1]

  if (!selectedItem) {
    console.log("Invalid item option")
    return
  }

  const returnedItem = library.returnSelectedItem(selectedItem, user)
  console.log(`Returned: ${returnedItem.getDescription()}`)
}

async function seed() {
  library.addItem(new Book("Clean Code", 2008, "Robert C. Martin"));
  library.addItem(new Book("The Pragmatic Programmer", 1999, "Andrew Hunt"));
  library.addItem(new Book("Design Patterns", 1994, "Erich Gamma"));
  library.addItem(new Book("Refactoring", 1999, "Martin Fowler"));
  library.addItem(new Magazine("National Geographic", 2021, "March"));
  library.addItem(new Magazine("Tech Monthly", 2024, 1));
  library.addItem(new Magazine("Tech Monthly", 2024, 2));
  library.addItem(new Magazine("JavaScript Weekly", 2025, 10));
}

async function main() {
  await seed()
  while (true) {
    await menu()
    const chosenOption = await prompt("Choose an option: ")

    try {
      switch (chosenOption) {
        case "1":
          await addBook()
          break
        case "2":
          await addMagazine()
          break
        case "3":
          printList("Items:", library.getItemDescriptions())
          break
        case "4":
          await searchItems()
          break
        case "5":
          await borrowItem()
          break
        case "6":
          printList("Borrowed items:", user.getBorrowedItemDescriptions())
          break
        case "7":
          await returnItem()
          break
        case "0":
          readline.close()
        case "exit":
          readline.close()
          return
        default:
          console.log("Invalid option")
      }
    } catch (error) {
      console.log(error.message)
    }
  }
}

main()
