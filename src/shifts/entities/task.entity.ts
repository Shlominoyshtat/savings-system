import { Entity, Column, PrimaryGeneratedColumn, BaseEntity } from "typeorm";

@Entity('tasks')
export class Task extends BaseEntity{
    @PrimaryGeneratedColumn()
        id: number;
    
    @Column()
        taskDescription: string;

    @Column()
        nameSolid: string;

    @Column()
        timeStart: string;

    @Column()
        timeEnd: string;
}