//it is created for user service to interact with db
const userModel = require('../models/user.model');


//this will create a user
module.exports.createUser = async ({firstname, lastname, email, password}) => {
    if (!firstname || !email || !password) {
      throw new Error("All fields are required");
    }
    const user = await userModel.create({
      fullname: { firstname, lastname },
      email,
      password,
    });
    return user;    
}