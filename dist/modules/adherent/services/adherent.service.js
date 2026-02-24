"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdherentService = void 0;
const data_source_1 = require("../../../data-source");
const adherent_entity_1 = require("../entities/adherent.entity");
class AdherentService {
    constructor() {
        this.repository = data_source_1.AppDataSource.getRepository(adherent_entity_1.Adherent);
    }
    async getAll() {
        return await this.repository.find();
    }
    async getById(id) {
        return await this.repository.findOneBy({ id });
    }
    async create(adherentData) {
        const newAdherent = this.repository.create(adherentData);
        return await this.repository.save(newAdherent);
    }
}
exports.AdherentService = AdherentService;
