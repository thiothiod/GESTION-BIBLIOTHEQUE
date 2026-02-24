"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupSwagger = exports.swaggerSpec = void 0;
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const baseUrl = process.env.BASE_URL || "http://localhost:3000/api";
const env = process.env.NODE_ENV || "development";
const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "API Bibliothèque IIBS",
            version: "1.0.0",
            description: "Documentation complète de l'API pour la gestion de bibliothèque",
        },
        servers: [
            {
                url: baseUrl,
                description: "Serveur",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
        },
        security: [
            {
                bearerAuth: [],
            },
        ],
    },
    // Use TS files in development and compiled JS in production
    apis: env === "production"
        ? [
            "./dist/modules/adherent/**/*.js",
            "./dist/modules/ouvrage/**/*.js",
            "./dist/modules/pret/**/*.js",
            "./dist/modules/auth/**/*.js",
        ]
        : [
            "./src/modules/adherent/**/*.ts",
            "./src/modules/ouvrage/**/*.ts",
            "./src/modules/pret/**/*.ts",
            "./src/modules/auth/**/*.ts",
        ],
};
exports.swaggerSpec = (0, swagger_jsdoc_1.default)(options);
const setupSwagger = (app) => {
    // Serve Swagger UI at /api/docs
    app.use("/api/docs", swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(exports.swaggerSpec, { explorer: true }));
    // Expose raw JSON spec for tooling or tests
    app.get("/api/docs.json", (_req, res) => {
        res.setHeader("Content-Type", "application/json");
        res.send(exports.swaggerSpec);
    });
    console.log(`Swagger disponible sur ${baseUrl}/docs`);
};
exports.setupSwagger = setupSwagger;
