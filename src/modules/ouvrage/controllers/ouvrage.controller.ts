import { Request, Response } from "express";
import { OuvrageService } from "../services/ouvrage.service";

const service = new OuvrageService();

export class OuvrageController {
  async getAll(req: Request, res: Response) {
    try {
      const data = await service.getAll();
      res.json({ success: true, data });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const ouvrage = await service.getById(id);

      if (!ouvrage) {
        return res.status(404).json({ success: false, message: "Ouvrage non trouvé" });
      }

      res.json({ success: true, data: ouvrage });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const newOuvrage = await service.create(req.body);
      res.status(201).json({ success: true, data: newOuvrage });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}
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