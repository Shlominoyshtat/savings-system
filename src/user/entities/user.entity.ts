import {Column, PrimaryGeneratedColumn, Entity, BaseEntity} from 'typeorm';

@Entity('usersaccounts')
export class User extends BaseEntity{
    @PrimaryGeneratedColumn()
        id: number;

    @Column()
        name: string
        
    @Column()
        rank: number;
}
