import express from "express";
import "reflect-metadata";
import { AppDataSource } from "./data-source";
import pretRoutes from "./modules/pret/routes/pret.routes";
import adherentRoutes from "./modules/adherent/routes/adherent.routes";
import { setupSwagger } from "./config/swagger"; // <-- import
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

// Base de données
AppDataSource.initialize()
  .then(() => {
    console.log("Base de données connectée !");
    app.listen(3000, () => console.log("Serveur sur http://localhost:3000"));
  })
  .catch((err) => console.error(err));
app.get("/", (req, res) => {
  res.send("Backend GESTION-BIBLIOTHEQUE OK 🚀");
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
export default app;