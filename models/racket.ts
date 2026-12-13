import { DocumentReference, Timestamp } from 'firebase/firestore';
import { IMeasurement } from '@/models/measurement';

export enum GripSize {
    L1 = 'l1',
    L2 = 'l2',
    L3 = 'l3',
    L4 = 'l4',
}

export interface IRacketDto {
    reference: DocumentReference;
    brand: string;
    createdAt: Timestamp;
    gripSize: GripSize;
    headSize: IMeasurement;
    image: string;
    length: IMeasurement;
    line: string;
    model: string;
    number: number;
    player: DocumentReference;
    stringingNotes: string;
    weight: IMeasurement;
    year: number;
}

export interface IRacketCardStringing {
    mains: string;
    crosses: string;
    strungAt: Timestamp;
}

export interface IRacketCard {
    brand: string;
    image: string;
    lastStringing?: IRacketCardStringing;
    line: string;
    model: string;
    number: number;
    player: string;
    year: number;
}
