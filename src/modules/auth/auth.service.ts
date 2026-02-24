import { AppDataSource } from "../../data-source";
import { Adherent } from "../adherent/entities/adherent.entity";import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export class AuthService {
  private adherentRepo = AppDataSource.getRepository(Adherent);

  async register(data: any) {
    const existing = await this.adherentRepo.findOne({
      where: { email: data.email },
    });

    if (existing) throw new Error("Email déjà utilisé");

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = this.adherentRepo.create({
      ...data,
      motDePasse: hashedPassword,
    });

    await this.adherentRepo.save(user);

    return user;
  }

  async login(email: string, password: string) {
    const user = await this.adherentRepo.findOne({
      where: { email },
    });

    if (!user) throw new Error("Utilisateur non trouvé");

    const isMatch = await bcrypt.compare(password, user.motDePasse);

    if (!isMatch) throw new Error("Mot de passe incorrect");

    const token = jwt.sign(
      { id: user.id, role: user.role },
      "SECRET_KEY",
      { expiresIn: "1d" }
    );

    return { user, token };
  }
}