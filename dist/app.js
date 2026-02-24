"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initDB = exports.app = void 0;
const express_1 = __importDefault(require("express"));
require("reflect-metadata");
const data_source_1 = require("./data-source");
const pret_routes_1 = __importDefault(require("./modules/pret/routes/pret.routes"));
const adherent_routes_1 = __importDefault(require("./modules/adherent/routes/adherent.routes"));
const ouvrage_routes_1 = __importDefault(require("./modules/ouvrage/routes/ouvrage.routes"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const swagger_1 = require("./config/swagger");
require("dotenv/config");
const auth_routes_1 = __importDefault(require("./modules/auth/auth.routes"));
exports.app = (0, express_1.default)();
exports.app.use(express_1.default.json());
// Routes Prêts
exports.app.use("/api/prets", pret_routes_1.default);
exports.app.use("/api/auth", auth_routes_1.default);
exports.app.use("/api/adherents", adherent_routes_1.default);
exports.app.use("/api/ouvrages", ouvrage_routes_1.default);
exports.app.use("/api-docs", swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_1.swaggerSpec));
// Initialize database
const initDB = () => {
    return data_source_1.AppDataSource.initialize()
        .then(() => {
        console.log("Base de données connectée !");
    })
        .catch(err => console.error(err));
};
exports.initDB = initDB;
const PORT = process.env.PORT || 3000;
exports.app.listen(PORT, () => {
    console.log(`Serveur sur le port ${PORT}`);
});
exports.default = exports.app;
