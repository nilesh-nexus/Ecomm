const argon2 = require('argon2');
const { getUserByEmail, createProfile, updateProfile, updatePassword} = require('../models/userModel');
const jwtToken = require('jsonwebtoken');

const Register = async (firstName, lastName, email, password) => {
    try {
        const fullName = `${firstName} ${lastName}`;

        const existingUser = await getUserByEmail(email);
        if (existingUser.rows.length > 0) {
            return { success: false, message: 'User already registered!' };
        }

        const hashPassword = await argon2.hash(password, {
            type: argon2.argon2id,
            memoryCost: 2 ** 16,
            timeCost: 5,
            parallelism: 1,
        });

        const user = await createProfile(fullName, email, hashPassword);
        const { password_hash, ...safeUser } = user.rows[0];

        return { success: true, message: 'User registered successfully', user: safeUser };
    } catch (error) {
        return { success: false, message: 'Registration failed', error: error.message };
    }
};

const Login = async (email, password) => {
    try {
        const result = await getUserByEmail(email);
        if (!result.rows.length) {
            return { success: false, message: 'Invalid credentials' };
        }

        const user = result.rows[0];
        const isAuthenticated = await argon2.verify(user.password_hash, password);

        if (!isAuthenticated) {
            return { success: false, message: 'Invalid credentials' };
        }

        const { password_hash, ...safeUser } = user;
        const token = jwtToken.sign(
            {id:user.id,email:user.email},
            process.env.JWT_SECRET,
            {expiresIn: process.env.JWT_EXPIRES_IN}
        )
        return { success: true, message: 'Login successful',token, user: safeUser };
    } catch (error) {
        return { success: false, message: 'Login failed', error: error.message };
    }
};

const UpdateProfile = async(firstName, lastName, phone, email) =>{
    try {
        const fullName = `${firstName} ${lastName}`
        const result = await updateProfile(fullName, phone, email);
        if(!result.rowCount){
            return {
                success: false,
                message: "User datails not found...!"
            }
        }
        return {
            success: true,
            message: "Profile updatation done...",
            profile: result.rows[0]
        }
    } catch (error) {
        return({success:false, message:error.message});
    }
}

const ChangePassword = async(currentPassword, newPassword, email) => {
    const result = await getUserByEmail(email);
    const user = result.rows[0];
    const isMatch = await argon2.verify(user.password_hash,currentPassword);
    if(!isMatch){
        return {
            success: false,
            message: "Password mismatch..! please check your password."
        }
    }
    const hashNewPassword = await argon2.hash(newPassword, {
        type: argon2.argon2id,
        memoryCost: 2 ** 16,
        timeCost: 5,
        parallelism: 1,
    });

    await updatePassword(hashNewPassword, email);
    return {
        success: true,
        message: "Password changed successfully..!"
    };
}

module.exports = { 
    Register, 
    Login, 
    UpdateProfile,
    ChangePassword
};
