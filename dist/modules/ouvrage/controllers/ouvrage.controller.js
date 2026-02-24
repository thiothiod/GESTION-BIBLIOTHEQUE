"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OuvrageController = void 0;
const ouvrage_service_1 = require("../services/ouvrage.service");
const service = new ouvrage_service_1.OuvrageService();
class OuvrageController {
    async getAll(req, res) {
        try {
            const data = await service.getAll();
            res.json({ success: true, data });
        }
        catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }
    async getById(req, res) {
        try {
            const id = Number(req.params.id);
            const ouvrage = await service.getById(id);
            if (!ouvrage) {
                return res.status(404).json({ success: false, message: "Ouvrage non trouvé" });
            }
            res.json({ success: true, data: ouvrage });
        }
        catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }
    async create(req, res) {
        try {
            const newOuvrage = await service.create(req.body);
            res.status(201).json({ success: true, data: newOuvrage });
        }
        catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }
}
exports.OuvrageController = OuvrageController;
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
/**
 * @swagger
 * tags:
 *   name: Exemplaires
 *   description: Gestion des exemplaires d’ouvrages
 */
/**
 * @swagger
 * /exemplaires:
 *   get:
 *     summary: Lister tous les exemplaires
 *     tags: [Exemplaires]
 *     responses:
 *       200:
 *         description: Liste des exemplaires
 */
/**
 * @swagger
 * /exemplaires/{id}:
 *   get:
 *     summary: Récupérer un exemplaire par ID
 *     tags: [Exemplaires]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *     responses:
 *       200:
 *         description: Exemplaire trouvé
 *       404:
 *         description: Exemplaire non trouvé
 */ 
