export class ApplicationException extends Error {
    statusCode: number;

    constructor(message: string, statusCode: number,
        options?:ErrorOptions
    ) {
        super(message, options);
        this.statusCode = statusCode;
    }
}


export interface IError extends Error {
    statusCode: number;
}

export class InvalidCredentialsException extends ApplicationException {
    constructor(message = 'Invalid credentials') {
        super(message, 400);
    }
}



export class InvalidTokenException extends ApplicationException {
    constructor(message = 'Invalid token') {
        super(message, 409);
    }
}

export class NotFoundException extends ApplicationException {
    constructor(message = 'Resource not found') {
        super(message, 404);
    }   
}