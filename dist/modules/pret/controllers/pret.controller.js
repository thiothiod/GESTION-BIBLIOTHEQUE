"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PretController = void 0;
const pret_services_1 = require("../services/pret.services");
const pretService = new pret_services_1.PretService();
class PretController {
    // Lister tous les prêts
    async getAll(req, res) {
        try {
            const prets = await pretService.getAll();
            res.json({ success: true, data: prets });
        }
        catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }
    // Lister les prêts d’un adhérent
    async getByAdherent(req, res) {
        try {
            const idAdherent = Number(req.params.idAdherent);
            const prets = await pretService.getByAdherent(idAdherent);
            res.json({ success: true, data: prets });
        }
        catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }
    // Créer un nouveau prêt
    async createPret(req, res) {
        try {
            res.json({ message: "Prêt créé avec succès" });
        }
        catch (error) {
            res.status(500).json({ message: "Erreur serveur" });
        }
    }
    // Retourner un prêt
    async retourPret(req, res) {
        try {
            const idPret = Number(req.params.id);
            const pret = await pretService.retourPret(idPret);
            res.json({ success: true, data: pret });
        }
        catch (err) {
            res.status(400).json({ success: false, message: err.message });
        }
    }
    // Lister les prêts en retard
    async getRetards(req, res) {
        try {
            const prets = await pretService.getRetards();
            res.json({ success: true, data: prets });
        }
        catch (err) {
            res.status(500).json({ success: false, message: err.message });
        }
    }
}
exports.PretController = PretController;
/**
 * @swagger
 * tags:
 *   name: Prets
 *   description: Gestion des prêts
 */
/**
 * @swagger
 * /prets:
 *   get:
 *     summary: Lister tous les prêts
 *     tags: [Prets]
 *     responses:
 *       200:
 *         description: Liste des prêts
 */
/**
 * @swagger
 * /prets:
 *   post:
 *     summary: Créer un prêt
 *     tags: [Prets]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               idAdherent:
 *                 type: integer
 *               idOuvrage:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Prêt créé
 *       400:
 *         description: Erreur de validation ou adhérent déjà en prêt
 */
/**
 * @swagger
 * /prets/retour/{id}:
 *   post:
 *     summary: Retourner un prêt
 *     tags: [Prets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Prêt retourné
 *       400:
 *         description: Erreur
 */
/**
 * @swagger
 * /prets/retards:
 *   get:
 *     summary: Lister les prêts en retard
 *     tags: [Prets]
 *     responses:
 *       200:
 *         description: Liste des prêts en retard
 */ 
