import { ObjectId, ProjectionFields } from 'mongoose';
import { DBRepo } from '../../DB/DBRepo';
import { IUser } from '../../DB/models/user.model';
import userModel from '../../DB/models/user.model';

export class UserRepository extends DBRepo<IUser> {
    constructor() {
        super(userModel);
    }

    async findByEmail(email: string): Promise<IUser | null> {
        return this.findOne({ filter: { email } });
    }
    
    async findById(id: string | ObjectId, select?: ProjectionFields<IUser>) {
    return this.findOne({ filter: { _id: id }, select });
}
 
}

