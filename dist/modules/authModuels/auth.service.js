"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthServices = void 0;
const user_model_1 = require("../../DB/models/user.model");
const types_1 = require("../../utils/errors/types");
class AuthServices {
    userModel = user_model_1.UserModel;
    signUp = async (req, res, next) => {
        const { name, email, password, confirmPassword, } = req.body;
        const isEmailExist = await this.userModel.findOne({ email });
        if (isEmailExist) {
            throw new types_1.ApplicationErorr('email already exist', 400);
        }
        const user = await this.userModel.create({
            name,
            email,
            password,
            confirmPassword,
        });
        return res.json({ user });
    };
}
exports.AuthServices = AuthServices;
