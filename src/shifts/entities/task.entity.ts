import { User } from "src/user/entities/user.entity";
import { Entity, Column, PrimaryGeneratedColumn, BaseEntity, ManyToOne, JoinColumn } from "typeorm";

@Entity('tasks')
export class Task extends BaseEntity{
    @PrimaryGeneratedColumn()
        id: number;
    
    @Column()
        taskDescription: string;

    @Column()
        timeStart: string;

    @Column()
        timeEnd: string;

    @ManyToOne(()=> User)
    @JoinColumn({name: 'soliderId'})
    solider: User;
}

