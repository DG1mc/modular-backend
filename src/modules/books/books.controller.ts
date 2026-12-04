import { Controller, Get, Post, Param, Body, ParseIntPipe } from '@nestjs/common';
import { BooksService, type Book } from './books.service.js';

/** Controller: endpoint /books */
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) { }

  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Book {
    return this.booksService.findOne(id);
  }

  @Post()
  create(@Body() dto: Omit<Book, 'id'>): Book {
    return this.booksService.create(dto);
  }
}