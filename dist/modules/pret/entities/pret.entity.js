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
exports.Pret = void 0;
const typeorm_1 = require("typeorm");
const adherent_entity_1 = require("../../adherent/entities/adherent.entity");
const exemplaire_entity_1 = require("../../ouvrage/entities/exemplaire.entity");
let Pret = class Pret {
};
exports.Pret = Pret;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Pret.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => adherent_entity_1.Adherent, (adherent) => adherent.prets),
    __metadata("design:type", adherent_entity_1.Adherent)
], Pret.prototype, "adherent", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => exemplaire_entity_1.Exemplaire, (exemplaire) => exemplaire.prets),
    __metadata("design:type", exemplaire_entity_1.Exemplaire)
], Pret.prototype, "exemplaire", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" }),
    __metadata("design:type", Date)
], Pret.prototype, "datePret", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "timestamp", nullable: true }),
    __metadata("design:type", Object)
], Pret.prototype, "dateRetourPrevu", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: "timestamp", nullable: true }),
    __metadata("design:type", Object)
], Pret.prototype, "dateRetourReelle", void 0);
exports.Pret = Pret = __decorate([
    (0, typeorm_1.Entity)()
], Pret);
