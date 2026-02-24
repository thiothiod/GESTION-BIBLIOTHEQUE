import { AppDataSource } from "./data-source";

AppDataSource.initialize()
  .then(() => {
    console.log("✅ Connexion à la base de données réussie !");
    process.exit(0);
  })
  .catch(err => {
    console.error("❌ Échec de la connexion :", err);
    process.exit(1);
  });