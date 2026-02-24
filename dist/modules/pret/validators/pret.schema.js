"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPretSchema = void 0;
const zod_1 = require("zod");
exports.createPretSchema = zod_1.z.object({
    idAdherent: zod_1.z.coerce
        .number()
        .positive("L'id adhérent doit être positif"),
    idOuvrage: zod_1.z.coerce
        .number()
        .positive("L'id ouvrage doit être positif"),
});
