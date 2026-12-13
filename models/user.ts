import { DocumentReference, Timestamp } from 'firebase/firestore';

export enum UserRole {
    STRINGER = 'stringer',
    PLAYER = 'player',
}

export interface IUserDto {
    reference: DocumentReference;
    createdAt: Timestamp;
    firstName: string;
    isAdmin: boolean;
    lastName: string;
    phone: string;
    roles: Array<UserRole>;
}
