import express from "express";
import "reflect-metadata";
import { AppDataSource } from "./data-source";
import pretRoutes from "./modules/pret/routes/pret.routes";
import adherentRoutes from "./modules/adherent/routes/adherent.routes";
import ouvrageRoutes from "./modules/ouvrage/routes/ouvrage.routes";
import { setupSwagger } from "./config/swagger";
import "dotenv/config";
import authRoutes from "./modules/auth/auth.routes";
export const app = express();
app.use(express.json());

// Routes Prêts
app.use("/api/prets", pretRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/adherents", adherentRoutes);
app.use("/api/ouvrages", ouvrageRoutes);
// Initialize database
export const initDB = () => {
  return AppDataSource.initialize()
    .then(() => {
      console.log("Base de données connectée !");
    })
    .catch(err => console.error(err));
};
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Serveur sur le port ${PORT}`);
});

// Setup Swagger UI and spec endpoints
setupSwagger(app);
export default app;
