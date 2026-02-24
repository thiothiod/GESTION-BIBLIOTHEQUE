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
exports.Ouvrage = void 0;
const typeorm_1 = require("typeorm");
const pret_entity_1 = require("../../pret/entities/pret.entity");
const exemplaire_entity_1 = require("./exemplaire.entity");
let Ouvrage = class Ouvrage {
};
exports.Ouvrage = Ouvrage;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Ouvrage.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Ouvrage.prototype, "titre", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Ouvrage.prototype, "dateEdition", void 0);
__decorate([
    (0, typeorm_1.Column)("text", { array: true }),
    __metadata("design:type", Array)
], Ouvrage.prototype, "auteurs", void 0);
__decorate([
    (0, typeorm_1.Column)("text", { array: true }),
    __metadata("design:type", Array)
], Ouvrage.prototype, "motsCles", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => exemplaire_entity_1.Exemplaire, (ex) => ex.ouvrage),
    __metadata("design:type", exemplaire_entity_1.Exemplaire)
], Ouvrage.prototype, "exemplaires", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => pret_entity_1.Pret, pret => pret.ouvrage),
    __metadata("design:type", Array)
], Ouvrage.prototype, "prets", void 0);
exports.Ouvrage = Ouvrage = __decorate([
    (0, typeorm_1.Entity)() // <- obligatoire
], Ouvrage);
