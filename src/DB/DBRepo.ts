import { ObjectId, ProjectionFields,
    Model, FilterQuery, QueryOptions
 } from "mongoose";

export abstract class DBRepo<T> {
  constructor(protected model: Model<T>) {}

  async create(data: Partial<T>): Promise<T> {
    return this.model.create(data);
  }

  async findOne({
    filter,
    select,
    options,
  }: {
    filter: FilterQuery<T>;
    select?: ProjectionFields<T>;
    options?: QueryOptions;
  }) {
    return this.model.findOne(filter, select, options);
  }

  async findById(id: string | ObjectId, select?: ProjectionFields<T>) {
    return this.model.findById(id, select);
  }
}
