"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserServices = void 0;
class UserServices {
    constructor() { }
    sayHello(req, res, next) {
        return res.json({ message: 'Hello World' });
    }
    getUser(req, res, next) {
        return res.json({ name: 'John Doe', email: 'john.doe@example.com', age: 30 });
    }
}
exports.UserServices = UserServices;
