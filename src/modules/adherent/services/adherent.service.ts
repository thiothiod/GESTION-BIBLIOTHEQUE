import { AppDataSource } from "../../../data-source";
import { Adherent } from "../entities/adherent.entity";

export class AdherentService {
  private repository = AppDataSource.getRepository(Adherent);

  async getAll(): Promise<Adherent[]> {
    return await this.repository.find();
  }

  async getById(id: number): Promise<Adherent | null> {
    return await this.repository.findOneBy({ id });
  }

  async create(adherentData: Partial<Adherent>): Promise<Adherent> {
    const newAdherent = this.repository.create(adherentData);
    return await this.repository.save(newAdherent);
  }
}
