"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bootstrap = void 0;
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
const routes_1 = __importDefault(require("./routes"));
const app = (0, express_1.default)();
dotenv_1.default.config({ path: path_1.default.resolve('./config/.env') });
const bootstrap = () => {
    const port = process.env.PORT || 3000;
    const portNumber = typeof port === 'string' ? parseInt(port, 10) : port;
    app.use(express_1.default.json());
    app.use('/api', routes_1.default);
    app.use(routes_1.default); // Also mount at root so /users works directly
    app.get('/', (req, res) => {
        res.json('Welcome to the Social App API');
    });
    app.listen(portNumber, () => {
        console.log(`Server is running on http://localhost:${portNumber}`);
    });
};
exports.bootstrap = bootstrap;
