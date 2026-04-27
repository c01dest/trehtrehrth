// ===== Класс одной книги =====
class Book {
  private static currentId = 1;

  public readonly id: number;
  public readonly title: string;
  public readonly author: string;
  public readonly createdAt: Date;

  constructor(title: string, author: string) {
    this.id = Book.currentId++;
    this.title = title;
    this.author = author;
    this.createdAt = new Date();
  }

  getFullInfo(): string {
    return `${this.title} — ${this.author} (ID: ${this.id})`;
  }
}

// ===== Хранилище книг =====
class BookStore {
  private books: Book[] = [];

  add(book: Book): void {
    this.books.push(book);
  }

  getAll(): Book[] {
    return this.books;
  }

  getCount(): number {
    return this.books.length;
  }

  exists(title: string, author: string): boolean {
    return this.books.some(
      b => b.title === title && b.author === author
    );
  }
}

// ===== Класс приложения =====
class App {
  private store = new BookStore();

  private titleInput: HTMLInputElement;
  private authorInput: HTMLInputElement;
  private addBtn: HTMLButtonElement;
  private errorBlock: HTMLElement;
  private countBlock: HTMLElement;
  private list: HTMLElement;

  constructor() {
    this.titleInput = document.getElementById("titleInput") as HTMLInputElement;
    this.authorInput = document.getElementById("authorInput") as HTMLInputElement;
    this.addBtn = document.getElementById("addBtn") as HTMLButtonElement;
    this.errorBlock = document.getElementById("error")!;
    this.countBlock = document.getElementById("count")!;
    this.list = document.getElementById("list")!;

    this.addBtn.addEventListener("click", () => this.handleAdd());
  }

  private normalize(value: string): string {
    return value.trim().replace(/\s+/g, " ");
  }

  private showError(message: string): void {
    this.errorBlock.textContent = message;
  }

  private clearError(): void {
    this.errorBlock.textContent = "";
  }

  private handleAdd(): void {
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

  private render(): void {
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