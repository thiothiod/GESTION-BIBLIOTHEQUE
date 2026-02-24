import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Pret } from "../../pret/entities/pret.entity";

@Entity()
export class Adherent {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nom!: string;

  @Column()
  prenom!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  motDePasse!: string;

  @Column({ default: "USER" })
    role!: "USER" | "ADMIN";

  @OneToMany(() => Pret, pret => pret.adherent)
  prets?: Pret[];
}