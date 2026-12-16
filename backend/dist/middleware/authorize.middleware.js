"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireRoles = requireRoles;
function requireRoles(...allowedRoles) {
    return (request, response, next) => {
        if (!request.auth || !allowedRoles.includes(request.auth.role)) {
            response.status(403).json({
                error: { code: "FORBIDDEN", message: "You do not have permission to perform this action." },
            });
            return;
        }
        next();
    };
}
