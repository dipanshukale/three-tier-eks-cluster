"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = register;
exports.loginUser = loginUser;
exports.currentUser = currentUser;
const auth_service_js_1 = require("../services/auth.service.js");
const index_js_1 = require("../models/index.js");
async function register(request, response) {
    try {
        const result = await (0, auth_service_js_1.registerCustomer)(request.body);
        response.status(201).json({ data: result });
    }
    catch (error) {
        if (error instanceof Error && error.name === "ConflictError") {
            response.status(409).json({
                error: { code: "EMAIL_IN_USE", message: error.message },
            });
            return;
        }
        throw error;
    }
}
async function loginUser(request, response) {
    try {
        const result = await (0, auth_service_js_1.login)(request.body);
        response.status(200).json({ data: result });
    }
    catch (error) {
        if (error instanceof auth_service_js_1.InvalidCredentialsError) {
            response.status(401).json({
                error: { code: "INVALID_CREDENTIALS", message: error.message },
            });
            return;
        }
        throw error;
    }
}
async function currentUser(request, response) {
    if (!request.auth) {
        response.status(401).json({ error: { code: "UNAUTHENTICATED", message: "Authentication is required." } });
        return;
    }
    const user = await index_js_1.User.findById(request.auth.id);
    if (!user || !user.isActive) {
        response.status(401).json({ error: { code: "UNAUTHENTICATED", message: "User is unavailable." } });
        return;
    }
    response.status(200).json({
        data: { id: String(user._id), name: user.name, email: user.email, role: user.role },
    });
}
