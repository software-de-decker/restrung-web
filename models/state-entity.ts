import type { IUserDto } from './user';
import type { IRacketDto } from './racket';
import type { IStringJobDto } from './string-job';
import type { IStringDto } from './tennis-string';

export type Entity = IUserDto | IStringDto | IStringJobDto | IRacketDto;

export interface IStateEntity {
    loading: boolean;
    error: Error | null;
}

export interface IEntity<T extends Entity> extends IStateEntity {
    data: T | null;
}

export interface IEntityList<T extends Entity> extends IStateEntity {
    data: Array<T>;
}
