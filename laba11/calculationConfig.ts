import {CalculationType, CalculationConfig} from "./types";

export const calculationConfigs: Record<CalculationType, CalculationConfig> = {
    volume: {
        name: "Объем шара",
        inputs: [
            {key: "radius1", placeholder: "Радиус R", label: "Радиус R"},
        ],
        formula: 'V = (4/3) × π × R³',
        description: 'Расчет объема одного шара'
    },
    average: {
        name: "Средний объем",
        inputs: [
            {key: "radius1", placeholder: "Радиус R1", label: "Радиус R1"},
            {key: "radius2", placeholder: "Радиус R2", label: "Радиус R2"},
            {key: "radius3", placeholder: "Радиус R3", label: "Радиус R3"},
        ],
        formula: 'Z = (V₁ + V₂ + V₃) / 3',
        description: 'Средний объем трех шаров'
    }
}