"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const data_source_1 = require("./data-source");
data_source_1.AppDataSource.initialize()
    .then(() => {
    console.log("✅ Connexion à la base de données réussie !");
    process.exit(0);
})
    .catch(err => {
    console.error("❌ Échec de la connexion :", err);
    process.exit(1);
});
