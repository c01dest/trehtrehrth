"use strict";
// ===== Класс одной книги =====
class Book {
    static currentId = 1;
    id;
    title;
    author;
    createdAt;
    constructor(title, author) {
        this.id = Book.currentId++;
        this.title = title;
        this.author = author;
        this.createdAt = new Date();
    }
    getFullInfo() {
        return `${this.title} — ${this.author} (ID: ${this.id})`;
    }
}
// ===== Хранилище книг =====
class BookStore {
    books = [];
    add(book) {
        this.books.push(book);
    }
    getAll() {
        return this.books;
    }
    getCount() {
        return this.books.length;
    }
    exists(title, author) {
        return this.books.some(b => b.title === title && b.author === author);
    }
}
// ===== Класс приложения =====
class App {
    store = new BookStore();
    titleInput;
    authorInput;
    addBtn;
    errorBlock;
    countBlock;
    list;
    constructor() {
        this.titleInput = document.getElementById("titleInput");
        this.authorInput = document.getElementById("authorInput");
        this.addBtn = document.getElementById("addBtn");
        this.errorBlock = document.getElementById("error");
        this.countBlock = document.getElementById("count");
        this.list = document.getElementById("list");
        this.addBtn.addEventListener("click", () => this.handleAdd());
    }
    normalize(value) {
        return value.trim().replace(/\s+/g, " ");
    }
    showError(message) {
        this.errorBlock.textContent = message;
    }
    clearError() {
        this.errorBlock.textContent = "";
    }
    handleAdd() {
        let title = this.normalize(this.titleInput.value);
        let author = this.normalize(this.authorInput.value);
        if (!title || !author) {
            this.showError("Заполните все поля");
            return;
        }
        if (this.store.exists(title, author)) {
            this.showError("Такая книга уже есть в списке");
            return;
        }
        this.clearError();
        const book = new Book(title, author);
        this.store.add(book);
        this.titleInput.value = "";
        this.authorInput.value = "";
        this.render();
    }
    render() {
        this.list.innerHTML = "";
        this.store.getAll().forEach(book => {
            const card = document.createElement("div");
            card.style.border = "1px solid black";
            card.style.padding = "10px";
            card.style.margin = "5px 0";
            card.innerHTML = `
        <strong>${book.title}</strong>

        Автор: ${book.author}

        ID: ${book.id}
      `;
            this.list.appendChild(card);
        });
        this.countBlock.textContent = String(this.store.getCount());
    }
}
document.addEventListener("DOMContentLoaded", () => {
    new App();
});
