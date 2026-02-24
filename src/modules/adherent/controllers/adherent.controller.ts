import { Request, Response } from "express";
import { AdherentService } from "../services/adherent.service";

const service = new AdherentService();

export class AdherentController {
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
      const adherent = await service.getById(id);

      if (!adherent) {
        return res.status(404).json({ success: false, message: "Adhérent non trouvé" });
      }

      res.json({ success: true, data: adherent });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async create(req: Request, res: Response) {
    try {
      const newAdherent = await service.create(req.body);
      res.status(201).json({ success: true, data: newAdherent });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}
