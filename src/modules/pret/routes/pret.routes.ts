import { Router } from "express";
import { PretController } from "../controllers/pret.controller";
import { validate } from "../../../middlewares/validate.middleware";
import { createPretSchema } from "../validators/pret.schema";
import { protect } from "../../../middlewares/auth.middleware";

const router = Router();
const controller = new PretController();

router.get("/", (req, res) => controller.getAll(req, res));

router.get("/adherent/:idAdherent", (req, res) =>
  controller.getByAdherent(req, res)
);

router.post(
  "/",
  protect,
  validate(createPretSchema),
  (req, res) => controller.createPret(req, res)
);

router.patch("/retour/:id", (req, res) =>
  controller.retourPret(req, res)
);

router.get("/retards", (req, res) =>
  controller.getRetards(req, res)
);

export default router;
