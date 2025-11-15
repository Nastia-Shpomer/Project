import {MotionType, MotionConfig} from "./types";

export const motionConfigs: Record<MotionType, MotionConfig> = {
    averageSpeed: {
        name: "Средняя скорость",
        inputs: [
            {key: "radius1", placeholder: "Радиус R1", label: "Радиус R1"},
            {key: "radius2", placeholder: "Радиус R2", label: "Радиус R2"},
            {key: "radius3", placeholder: "Радиус R3", label: "Радиус R3"},
        ],
        formula: 'Z = (v1 + v2 + v3)/3',
        description: 'Расчет средней скорости шаров с радиусами R1, R2, R3'
    }
}