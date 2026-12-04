import { Injectable, NotFoundException } from '@nestjs/common';

/** Kontrak data Buku */
export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  stock: number;
}

/** Service: business logic data buku (in-memory) */
@Injectable()
export class BooksService {
  private books: Book[] = [
    { id: 1, title: 'Belajar NestJS', author: 'Andi Wijaya', isbn: '978-1', stock: 3 },
    { id: 2, title: 'Dasar TypeScript', author: 'Budi Santoso', isbn: '978-2', stock: 1 },
  ];

  findAll(): Book[] {
    return this.books;
  }

  findOne(id: number): Book {
    const book = this.books.find((b) => b.id === id);
    if (!book) {
      throw new NotFoundException(`Buku dengan id ${id} tidak ditemukan`);
    }
    return book;
  }

  create(data: Omit<Book, 'id'>): Book {
    const newBook: Book = { id: this.books.length + 1, ...data };
    this.books.push(newBook);
    return newBook;
  }

  /** Dipakai LoansService saat buku dipinjam */
  decreaseStock(id: number): void {
    this.findOne(id).stock -= 1;
  }
}