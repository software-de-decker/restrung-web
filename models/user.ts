import { DocumentReference, Timestamp } from 'firebase/firestore';

export enum UserRole {
    STRINGER = 'stringer',
    PLAYER = 'player',
}

export enum UnitOfMeasurement {
    IMPERIAL = 'imperial',
    METRIC = 'metric',
}

export interface IUserDto {
    reference: DocumentReference;
    createdAt: Timestamp;
    firstName: string;
    isAdmin: boolean;
    lastName: string;
    phone: string;
    roles: Array<UserRole>;
    unitOfMeasurement: UnitOfMeasurement;
}
