"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OuvrageService = void 0;
const data_source_1 = require("../../../data-source");
const ouvrage_entity_1 = require("../entities/ouvrage.entity");
class OuvrageService {
    constructor() {
        this.repo = data_source_1.AppDataSource.getRepository(ouvrage_entity_1.Ouvrage);
    }
    getAll() {
        return this.repo.find();
    }
    getById(id) {
        return this.repo.findOne({ where: { id } });
    }
    create(data) {
        const ouvrage = this.repo.create(data);
        return this.repo.save(ouvrage);
    }
}
exports.OuvrageService = OuvrageService;
