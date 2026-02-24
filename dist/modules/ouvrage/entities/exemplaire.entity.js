"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Exemplaire = void 0;
const typeorm_1 = require("typeorm");
const ouvrage_entity_1 = require("./ouvrage.entity");
const pret_entity_1 = require("../../pret/entities/pret.entity");
let Exemplaire = class Exemplaire {
};
exports.Exemplaire = Exemplaire;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Exemplaire.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "timestamp" }),
    __metadata("design:type", Date)
], Exemplaire.prototype, "dateEnregistrement", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: "DISPONIBLE" }),
    __metadata("design:type", String)
], Exemplaire.prototype, "statut", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => ouvrage_entity_1.Ouvrage, (ouvrage) => ouvrage.exemplaires),
    __metadata("design:type", ouvrage_entity_1.Ouvrage)
], Exemplaire.prototype, "ouvrage", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => pret_entity_1.Pret, (pret) => pret.exemplaire),
    __metadata("design:type", Array)
], Exemplaire.prototype, "prets", void 0);
exports.Exemplaire = Exemplaire = __decorate([
    (0, typeorm_1.Entity)()
], Exemplaire);
