# OOP Principles Implemented in This Project

This project is a small library management system built with JavaScript classes to demonstrate core Object-Oriented Programming principles.

## Summary

This project implements the four main OOP pillars:

- Abstraction
- Encapsulation
- Inheritance
- Polymorphism

It also demonstrates object collaboration and responsibility separation in a practical library domain.

## Principles Used

### 1. Abstraction

The base class `LibraryItem` represents the common behavior of items in the library.

- It centralizes shared state like `title`, `year`, and `borrowedBy`.
- It prevents direct instantiation by behaving like an abstract class.
- It defines methods such as `getType()` and `getDetails()` that subclasses must implement.

Example:

- `models/library-item.js`

### 2. Encapsulation

The classes protect their internal state using private fields with `#`.

- `LibraryItem` hides `#title`, `#year`, and `#borrowedBy`.
- `User` hides `#name` and `#borrowedItems`.
- `Library` hides `#items`.

State changes happen only through class methods like:

- `borrowBy(user)`
- `returnBy(user)`
- `borrowItem(item)`
- `returnItem(item)`
- `addItem(item)`

This keeps the objects consistent and avoids invalid direct changes.

### 3. Inheritance

`Book` and `Magazine` inherit from `LibraryItem`.

- `Book` reuses the base item behavior and adds `author`.
- `Magazine` reuses the base item behavior and adds `edition`.

This avoids duplication and keeps shared logic in one place.

Examples:

- `models/book.js`
- `models/magazine.js`

### 4. Polymorphism

Different item types respond to the same method calls in their own way.

`LibraryItem#getDescription()` calls:

- `getType()`
- `getDetails()`

Since `Book` and `Magazine` implement these methods differently, the library can treat both as `LibraryItem` objects while still producing type-specific output.

Example:

- A `Book` returns `"Book"` and its author.
- A `Magazine` returns `"Magazine"` and its edition.

### 5. Association Between Objects

The system models relationships between objects:

- A `Library` stores many `LibraryItem` objects.
- A `User` keeps track of borrowed items.
- A `LibraryItem` knows which `User` borrowed it.

These objects collaborate to perform borrowing and returning operations.

### 6. Validation and Responsibility Distribution

Each class is responsible for protecting its own rules.

- `Library` validates that only valid `LibraryItem` and `User` instances are used.
- `LibraryItem` validates title and year.
- `Book` validates author.
- `Magazine` validates edition.
- `User` validates the user name and prevents duplicate borrowing records.

This keeps business rules close to the objects that own them.

## Project Structure

- [index.js](/home/gusmartins/www/roadmap-to-mid-level/oop/oop-principles/index.js) contains the CLI flow.
- [models/library-item.js](/home/gusmartins/www/roadmap-to-mid-level/oop/oop-principles/models/library-item.js) contains the abstract base item.
- [models/book.js](/home/gusmartins/www/roadmap-to-mid-level/oop/oop-principles/models/book.js) contains the `Book` subclass.
- [models/magazine.js](/home/gusmartins/www/roadmap-to-mid-level/oop/oop-principles/models/magazine.js) contains the `Magazine` subclass.
- [models/user.js](/home/gusmartins/www/roadmap-to-mid-level/oop/oop-principles/models/user.js) contains the user entity.
- [models/library.js](/home/gusmartins/www/roadmap-to-mid-level/oop/oop-principles/models/library.js) coordinates item storage, search, borrowing, and returns.
