"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_service_1 = require("./auth.service");
const validation_middleware_1 = __importDefault(require("../../middleware/validation.middleware"));
const auth_validation_1 = require("./auth.validation");
const authRouter = (0, express_1.Router)();
const authService = new auth_service_1.AuthServices();
authRouter.post('/signup', (0, validation_middleware_1.default)(auth_validation_1.signupSchema), authService.signUp);
exports.default = authRouter;
