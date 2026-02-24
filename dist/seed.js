"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = require("./data-source");
const ouvrage_entity_1 = require("./modules/ouvrage/entities/ouvrage.entity");
const adherent_entity_1 = require("./modules/adherent/entities/adherent.entity");
async function seed() {
    await data_source_1.AppDataSource.initialize();
    const ouvrageRepo = data_source_1.AppDataSource.getRepository(ouvrage_entity_1.Ouvrage);
    const adherentRepo = data_source_1.AppDataSource.getRepository(adherent_entity_1.Adherent);
    // Ajouter des ouvrages
    const ouvrage1 = ouvrageRepo.create({
        titre: "Histoire du Sénégal",
        dateEdition: "2020-01-01",
        auteurs: ["Mame Thioro Dieng"],
        motsCles: ["Histoire", "Sénégal"]
    });
    const ouvrage2 = ouvrageRepo.create({
        titre: "Géographie Africaine",
        dateEdition: "2019-05-12",
        auteurs: ["Abdou Sarr"],
        motsCles: ["Géographie", "Afrique"]
    });
    await ouvrageRepo.save([ouvrage1, ouvrage2]);
    // Ajouter des adhérents
    const adh1 = adherentRepo.create({
        nom: "Dieng",
        prenom: "Mame Thioro",
        email: "mame@test.com",
        motDePasse: "123456"
    });
    const adh2 = adherentRepo.create({
        nom: "Sarr",
        prenom: "Abdou",
        email: "abdou@test.com",
        motDePasse: "123456"
    });
    await adherentRepo.save([adh1, adh2]);
    console.log("✅ Données initialisées !");
    process.exit(0);
}
seed();
