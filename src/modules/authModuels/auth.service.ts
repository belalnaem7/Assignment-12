import type { NextFunction, Request,Response } from "express";
import { SignDto } from "./auth.DTO";
import { UserModel } from "../../DB/models/user.model";
import { Model } from "mongoose";
import { IUser } from "../userModuels/user.types";
import { ApplicationErorr } from "../../utils/errors/types";




export class AuthServices {

    private readonly userModel:Model<IUser> = UserModel

     signUp = async(req:Request, res:Response, next:NextFunction):Promise<Response> =>{
        const { 
            name,
            email,
            password,
            confirmPassword,
        }:SignDto = req.body;

        const isEmailExist = await this.userModel.findOne({ email })
        if (isEmailExist) {
            throw new ApplicationErorr('email already exist' , 400)
        }
        const user = await this.userModel.create({
            name,
            email,
            password,
            confirmPassword,
        })
        return res.json({user})
    }
}
