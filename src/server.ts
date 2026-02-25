import "reflect-metadata";
import express, { Request, Response } from "express";
import { AppDataSource } from "./data-source";

// Routes
import pretRoutes from "./modules/pret/routes/pret.routes";
import adherentRoutes from "./modules/adherent/routes/adherent.routes";
import authRoutes from "./modules/auth/auth.routes";

// Swagger
import { setupSwagger } from "./config/swagger";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware JSON
app.use(express.json());

// Routes principales
app.use("/api/prets", pretRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/adherents", adherentRoutes);

// Swagger
setupSwagger(app);

// Racine pour test rapide
app.get("/", (_req: Request, res: Response) => {
  res.send("Backend GESTION-BIBLIOTHEQUE OK 🚀");
});

// Base de données + démarrage serveur
AppDataSource.initialize()
  .then(() => {
    console.log("Base de données connectée !");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error("Erreur DB :", err));

export default app;