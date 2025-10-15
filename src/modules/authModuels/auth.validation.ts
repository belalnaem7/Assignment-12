import z from 'zod';


export const signupSchema = z.object({
    email:z.email(),
    name:z.string(),
    password:z.string(),
    confirmPassword:z.string(),
})
    .superRefine((args,ctx)=>{
        if (args.confirmPassword != args.password) {
            ctx.addIssue({
                code:"custom",
                path:['password','confirmPassword'],
                message:"password must be equel to confirmpassword",

            })
        };
        // if (!args.email.startsWith('belal')) {
        //     ctx.addIssue({
        //         code:"custom",
        //         path:['name'],
        //         message:"email must start with belal"
        //     })
        // }
    })

// .refine((args)=>{
//     // if(args.confirmPassword != args.password){
//     //     return true
//     // }
//     // return false
//     return args.confirmPassword == args.password
    
// },{
//     error:"password must be equel to confirmpassword",
//     path:['password','confirmpassword']
// })