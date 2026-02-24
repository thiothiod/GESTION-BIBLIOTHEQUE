"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const data_source_1 = require("../../data-source");
const adherent_entity_1 = require("../adherent/entities/adherent.entity");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
class AuthService {
    constructor() {
        this.adherentRepo = data_source_1.AppDataSource.getRepository(adherent_entity_1.Adherent);
    }
    async register(data) {
        const existing = await this.adherentRepo.findOne({
            where: { email: data.email },
        });
        if (existing)
            throw new Error("Email déjà utilisé");
        const hashedPassword = await bcryptjs_1.default.hash(data.password, 10);
        const user = this.adherentRepo.create({
            ...data,
            motDePasse: hashedPassword,
        });
        await this.adherentRepo.save(user);
        return user;
    }
    async login(email, password) {
        const user = await this.adherentRepo.findOne({
            where: { email },
        });
        if (!user)
            throw new Error("Utilisateur non trouvé");
        const isMatch = await bcryptjs_1.default.compare(password, user.motDePasse);
        if (!isMatch)
            throw new Error("Mot de passe incorrect");
        const token = jsonwebtoken_1.default.sign({ id: user.id, role: user.role }, "SECRET_KEY", { expiresIn: "1d" });
        return { user, token };
    }
}
exports.AuthService = AuthService;
