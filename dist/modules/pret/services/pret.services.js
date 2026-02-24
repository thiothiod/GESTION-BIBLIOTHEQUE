"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PretService = void 0;
const data_source_1 = require("../../..//data-source");
const pret_entity_1 = require("../entities/pret.entity");
const exemplaire_entity_1 = require("../../ouvrage/entities/exemplaire.entity");
const adherent_entity_1 = require("../..//adherent/entities/adherent.entity");
const typeorm_1 = require("typeorm");
class PretService {
    constructor() {
        this.pretRepo = data_source_1.AppDataSource.getRepository(pret_entity_1.Pret);
        this.exemplaireRepo = data_source_1.AppDataSource.getRepository(exemplaire_entity_1.Exemplaire);
        this.adherentRepo = data_source_1.AppDataSource.getRepository(adherent_entity_1.Adherent);
    }
    // Lister tous les prêts
    async getAll() {
        return this.pretRepo.find({
            relations: ["exemplaire", "exemplaire.ouvrage", "adherent"],
        });
    }
    // Lister les prêts d’un adhérent
    async getByAdherent(idAdherent) {
        return this.pretRepo.find({
            where: { adherent: { id: idAdherent } },
            relations: ["exemplaire", "exemplaire.ouvrage"],
        });
    }
    // Créer un nouveau prêt
    async createPret(idAdherent, idOuvrage) {
        const adherent = await this.adherentRepo.findOneBy({ id: idAdherent });
        if (!adherent)
            throw new Error("Adhérent non trouvé");
        // Vérifier si l'adhérent a déjà un prêt en cours
        const existingPret = await this.pretRepo.findOne({
            where: { adherent: { id: idAdherent }, dateRetourReelle: (0, typeorm_1.IsNull)() },
        });
        if (existingPret)
            throw new Error("L'adhérent a déjà un prêt en cours");
        // Chercher un exemplaire disponible
        const exemplaire = await this.exemplaireRepo.findOne({
            where: { ouvrage: { id: idOuvrage }, statut: "DISPONIBLE" },
            relations: ["ouvrage"],
        });
        if (!exemplaire)
            throw new Error("Aucun exemplaire disponible");
        // Mettre l'exemplaire en prêt
        exemplaire.statut = "EN_PRET";
        await this.exemplaireRepo.save(exemplaire);
        // Créer le prêt
        const pret = this.pretRepo.create({
            adherent,
            exemplaire,
            datePret: new Date(),
            dateRetourReelle: null,
            dateRetourPrevu: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 jours
        });
        await this.pretRepo.save(pret);
        return pret;
    }
    // Retourner un prêt
    async retourPret(idPret) {
        const pret = await this.pretRepo.findOne({
            where: { id: idPret },
            relations: ["exemplaire"],
        });
        if (!pret)
            throw new Error("Prêt non trouvé");
        // Marquer le prêt comme retourné
        await this.pretRepo.save(pret);
        // Remettre l'exemplaire disponible
        pret.exemplaire.statut = "DISPONIBLE";
        await this.exemplaireRepo.save(pret.exemplaire);
        return pret;
    }
    // Lister les prêts en retard
    async getRetards() {
        const pretsEnRetard = await this.pretRepo.find({
            where: { dateRetourReelle: (0, typeorm_1.IsNull)(), dateRetourPrevu: (0, typeorm_1.LessThan)(new Date()) },
            relations: ["adherent", "exemplaire", "exemplaire.ouvrage"],
        });
        return pretsEnRetard;
    }
}
exports.PretService = PretService;
