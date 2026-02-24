import { AppDataSource } from "../../../data-source";
import { Ouvrage } from "../entities/ouvrage.entity";

export class OuvrageService {
  private repo = AppDataSource.getRepository(Ouvrage);

  getAll() {
    return this.repo.find();
  }

  getById(id: number) {
    return this.repo.findOne({ where: { id } });
  }

  create(data: Partial<Ouvrage>) {
    const ouvrage = this.repo.create(data);
    return this.repo.save(ouvrage);
  }
}