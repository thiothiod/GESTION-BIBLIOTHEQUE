import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Pret } from "../../pret/entities/pret.entity";
import { Exemplaire } from "./exemplaire.entity";

@Entity() // <- obligatoire
export class Ouvrage {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  titre!: string;

  @Column()
  dateEdition!: string;

  @Column("text", { array: true })
  auteurs!: string[];

  @Column("text", { array: true })
  motsCles!: string[];


@OneToMany(() => Exemplaire, (ex) => ex.ouvrage)
exemplaires!: Exemplaire
  @OneToMany(() => Pret, pret => pret.ouvrage)
  prets?: Pret[];
}