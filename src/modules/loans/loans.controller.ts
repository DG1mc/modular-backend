import { Controller, Get, Post, Body } from '@nestjs/common';
import { LoansService, type Loan } from './loans.service.js';

/** Bentuk body pembuatan peminjaman */
interface CreateLoanDto {
  memberId: number;
  bookId: number;
}

/** Controller: endpoint /loans */
@Controller('loans')
export class LoansController {
  constructor(private readonly loansService: LoansService) { }

  @Get()
  findAll(): Loan[] {
    return this.loansService.findAll();
  }

  @Post()
  create(@Body() dto: CreateLoanDto): Loan {
    return this.loansService.create(dto.memberId, dto.bookId);
  }
}