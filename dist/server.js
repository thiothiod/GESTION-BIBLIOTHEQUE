"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
require("reflect-metadata");
const data_source_1 = require("./data-source");
const pret_routes_1 = __importDefault(require("./modules/pret/routes/pret.routes"));
const adherent_routes_1 = __importDefault(require("./modules/adherent/routes/adherent.routes"));
const swagger_1 = require("./config/swagger"); // <-- import
const auth_routes_1 = __importDefault(require("./modules/auth/auth.routes"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
// Routes
app.use("/api/prets", pret_routes_1.default);
app.use("/api/auth", auth_routes_1.default);
app.use("/api/adherents", adherent_routes_1.default);
// Swagger
(0, swagger_1.setupSwagger)(app);
// Base de données
data_source_1.AppDataSource.initialize()
    .then(() => {
    console.log("Base de données connectée !");
    app.listen(3000, () => console.log("Serveur sur http://localhost:3000"));
})
    .catch((err) => console.error(err));
exports.default = app;
