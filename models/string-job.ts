import { DocumentReference, Timestamp } from 'firebase/firestore';
import { IMeasurement } from '@/models/measurement';

export interface IPrice {
    unit: string;
    value: number;
}

export interface IStringJobString {
    id: DocumentReference;
    gauge: number;
    colour: number;
}

export interface IStringDirection {
    string: IStringJobString;
    tension: IMeasurement;
}

export interface IStringJobDto {
    createdAt: Timestamp;
    crosses: IStringDirection;
    mains: IStringDirection;
    playtime: number;
    price: IPrice;
    racket: DocumentReference;
    stringer: DocumentReference;
}
