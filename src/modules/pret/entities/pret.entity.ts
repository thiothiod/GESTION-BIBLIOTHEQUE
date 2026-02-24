import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Adherent } from "../../adherent/entities/adherent.entity";
import { Exemplaire } from "../../ouvrage/entities/exemplaire.entity";

@Entity()
export class Pret {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Adherent, (adherent) => adherent.prets)
  adherent!: Adherent;

  @ManyToOne(() => Exemplaire, (exemplaire) => exemplaire.prets)
  exemplaire!: Exemplaire;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  datePret!: Date;

  @Column({ type: "timestamp", nullable: true })
  dateRetourPrevu!: Date | null;

  @Column({ type: "timestamp", nullable: true })
  dateRetourReelle!: Date | null;
  ouvrage: any;
}