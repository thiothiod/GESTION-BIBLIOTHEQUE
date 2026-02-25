import swaggerJsDoc from "swagger-jsdoc";
import yaml from "js-yaml";
import swaggerUi from "swagger-ui-express";
import { Express } from "express";

const env = process.env.NODE_ENV || "development";
const baseUrl =
  process.env.BASE_URL || `https://${process.env.RENDER_EXTERNAL_HOSTNAME}/api`;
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
  apis:
    env === "production"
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

export const swaggerSpec = swaggerJsDoc(options);

export const setupSwagger = (app: Express) => {
  // Serve Swagger UI at /api/docs
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, { explorer: true }));

  // Expose raw JSON spec for tooling or tests
  app.get("/api/docs.json", (_req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.send(swaggerSpec);
  });

  // Expose YAML version of the spec
  app.get("/api/docs.yaml", (_req, res) => {
    try {
      const yamlSpec = yaml.dump(swaggerSpec as object);
      res.setHeader("Content-Type", "application/x-yaml");
      res.send(yamlSpec);
    } catch (e) {
      res.status(500).send("Erreur lors de la génération du spec YAML");
    }
  });

  console.log(`Swagger disponible sur ${baseUrl}/docs`);
};