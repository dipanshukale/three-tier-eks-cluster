"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = validate;
function validate(schema) {
    return (request, response, next) => {
        const result = schema.safeParse({
            body: request.body,
            query: request.query,
            params: request.params,
        });
        if (!result.success) {
            response.status(400).json({
                error: {
                    code: "VALIDATION_ERROR",
                    message: "Request validation failed.",
                    issues: result.error.issues,
                },
            });
            return;
        }
        next();
    };
}
