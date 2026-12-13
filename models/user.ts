import { DocumentReference, Timestamp } from 'firebase/firestore';

export enum UserRole {
    STRINGER = 'stringer',
    PLAYER = 'player',
}

export interface IUser {
    reference: DocumentReference;
    createdAt: Timestamp;
    firstName: string;
    isAdmin: boolean;
    lastName: string;
    phone: string;
    roles: Array<UserRole>;
}
