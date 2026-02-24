"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdherentController = void 0;
const adherent_service_1 = require("../services/adherent.service");
const service = new adherent_service_1.AdherentService();
class AdherentController {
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
            const adherent = await service.getById(id);
            if (!adherent) {
                return res.status(404).json({ success: false, message: "Adhérent non trouvé" });
            }
            res.json({ success: true, data: adherent });
        }
        catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }
    async create(req, res) {
        try {
            const newAdherent = await service.create(req.body);
            res.status(201).json({ success: true, data: newAdherent });
        }
        catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }
}
exports.AdherentController = AdherentController;
