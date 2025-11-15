export type CalculationType = 'volume' | 'average'

export interface SphereInputs {
    radius1: string;
    radius2: string;
    radius3: string;
}

export interface CalculationConfig {
    name: string;
    inputs: InputField[];
    formula: string;
    description: string;
}

export interface InputField {
    key: keyof SphereInputs;
    placeholder: string;
    label: string;
}

export interface CalculationHistory {
    type: string;
    result: string;
    calculation: string;
    timestamp: string;
}