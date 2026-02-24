import { Router } from "express";
import { AdherentController } from "../controllers/adherent.controller";

const router = Router();
const controller = new AdherentController();

router.get("/", (req, res) => controller.getAll(req, res));
router.get("/:id", (req, res) => controller.getById(req, res));
router.post("/", (req, res) => controller.create(req, res));


/**
 * @swagger
 * tags:
 *   name: Adherents
 *   description: Gestion des adhérents
 */

/**
 * @swagger
 * /adherents:
 *   post:
 *     summary: Créer un nouvel adhérent
 *     tags: [Adherents]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nom:
 *                 type: string
 *               prenom:
 *                 type: string
 *               email:
 *                 type: string
 *               motDePasse:
 *                 type: string
 *     responses:
 *       201:
 *         description: Adhérent créé avec succès
 *       400:
 *         description: Erreur de validation
 */
export default router;
