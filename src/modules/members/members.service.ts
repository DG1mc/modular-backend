import { Injectable, NotFoundException } from '@nestjs/common';

/** Kontrak data Anggota */
export interface Member {
  id: number;
  name: string;
  email: string;
  memberType: string;
}

/** Service: business logic data anggota (in-memory) */
@Injectable()
export class MembersService {
  private members: Member[] = [
    { id: 1, name: 'Citra Lestari', email: 'citra@example.com', memberType: 'mahasiswa' },
    { id: 2, name: 'Dewi Anggraini', email: 'dewi@example.com', memberType: 'dosen' },
  ];

  findAll(): Member[] {
    return this.members;
  }

  findOne(id: number): Member {
    const member = this.members.find((m) => m.id === id);
    if (!member) {
      throw new NotFoundException(`Member dengan id ${id} tidak ditemukan`);
    }
    return member;
  }

  create(data: Omit<Member, 'id'>): Member {
    const newMember: Member = { id: this.members.length + 1, ...data };
    this.members.push(newMember);
    return newMember;
  }
}