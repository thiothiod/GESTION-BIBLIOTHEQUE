import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from "typeorm";
import { Ouvrage } from "./ouvrage.entity";
import { Pret } from "../../pret/entities/pret.entity";

@Entity()
export class Exemplaire {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "timestamp" })
  dateEnregistrement!: Date;

  @Column({ default: "DISPONIBLE" })
  statut!: "DISPONIBLE" | "EN_PRET" | "ARCHIVE";

  @ManyToOne(() => Ouvrage, (ouvrage) => ouvrage.exemplaires)
  ouvrage!: Ouvrage;

  @OneToMany(() => Pret, (pret) => pret.exemplaire)
  prets!: Pret[];
}