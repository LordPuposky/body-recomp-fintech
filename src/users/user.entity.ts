import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity() // This tells NestJS: "Turn this class into a SQL table"
export class User {
  @PrimaryGeneratedColumn('uuid') // We use UUID (long random codes) instead of 1, 2, 3 IDs for banking security
  id: string;

  @Column({ type: 'text' })
  fullName: string;

  @Column({ type: 'text', unique: true }) // unique: true prevents duplicate emails
  email: string;

  @Column({ type: 'text', select: false }) // select: false hides the password when fetching data (security)
  password: string;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;
}
