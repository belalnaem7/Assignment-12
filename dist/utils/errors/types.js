"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationErorr = void 0;
;
class ApplicationErorr extends Error {
    statusCode;
    constructor(msg, statusCode, options = {}) {
        super(msg, options);
        this.statusCode = statusCode;
    }
}
exports.ApplicationErorr = ApplicationErorr;
