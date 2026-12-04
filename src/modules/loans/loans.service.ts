import { Injectable, BadRequestException } from '@nestjs/common';
import { BooksService } from '../books/books.service.js';
import { MembersService } from '../members/members.service.js';

/** Kontrak data Peminjaman */
export interface Loan {
  id: number;
  bookId: number;
  memberId: number;
  loanDate: string;
  returnDate: string | null;
}

/** Service: business logic peminjaman, memakai DI dari modul lain */
@Injectable()
export class LoansService {
  private loans: Loan[] = [];

  constructor(
    private readonly booksService: BooksService,
    private readonly membersService: MembersService,
  ) { }

  findAll(): Loan[] {
    return this.loans;
  }

  create(memberId: number, bookId: number): Loan {
    // Validasi: member dan buku harus ada (404 otomatis jika tidak ada)
    this.membersService.findOne(memberId);
    const book = this.booksService.findOne(bookId);

    // Validasi: stok buku harus > 0
    if (book.stock <= 0) {
      throw new BadRequestException(`Stok buku "${book.title}" habis`);
    }

    this.booksService.decreaseStock(bookId);
    const loan: Loan = {
      id: this.loans.length + 1,
      bookId,
      memberId,
      loanDate: new Date().toISOString(),
      returnDate: null,
    };
    this.loans.push(loan);
    return loan;
  }
}