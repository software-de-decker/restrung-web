import { IMeasurement } from '@/models/measurement';
import { DocumentReference } from 'firebase/firestore';

export enum StringMaterial {
    NAT_GUT = 'natural gut',
    SYN_GUT = 'synthetic gut',
    POLY = 'polyester',
    MULTI = 'multifilament',
    OTHER = 'other',
}

export interface IStringDto {
    reference: DocumentReference;
    brand: string;
    clientString: boolean;
    colours: Array<string>;
    gauges: Array<IMeasurement>;
    material: StringMaterial;
    name: string;
}
