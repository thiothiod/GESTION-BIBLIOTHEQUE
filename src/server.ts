import express from "express";
import "reflect-metadata";
import { AppDataSource } from "./data-source";
import pretRoutes from "./modules/pret/routes/pret.routes";
import adherentRoutes from "./modules/adherent/routes/adherent.routes";
import { setupSwagger } from "./config/swagger";
import authRoutes from "./modules/auth/auth.routes";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Routes
app.use("/api/prets", pretRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/adherents", adherentRoutes);

// Swagger
setupSwagger(app);

// Racine pour tester
app.get("/", (req, res) => {
  res.send("Backend GESTION-BIBLIOTHEQUE OK 🚀");
});

// Base de données + démarrage serveur
AppDataSource.initialize()
  .then(() => {
    console.log("Base de données connectée !");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error(err));

export default app;