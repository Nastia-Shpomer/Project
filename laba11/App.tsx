import React, {JSX, useState} from "react";
import {StyleSheet, Text, View,TouchableOpacity,ScrollView,Alert,KeyboardAvoidingView,Platform} from 'react-native';
import {CalculationType,SphereInputs,CalculationHistory} from "./types";
import {calculationConfigs} from "./calculationConfig";
import {CalculationButton} from "./components/CalculationButton";
import {InputField} from "./components/InputField";
import {HistoryItem} from "./components/HistoryItem";

export default function App(){
  const [calculationType, setCalculationType] = React.useState<CalculationType>('average');
  const [inputs, setInputs] = React.useState<SphereInputs>({
    radius1: '',
    radius2: '',
    radius3: ''
  });
  const [result, setResult] = useState<number|null>(null);
  const [history, setHistory] = React.useState<CalculationHistory[]>([]);


  const calculateSphereVolume = (radius: number): number => {
    return (4/3) * Math.PI * Math.pow(radius, 3);
  };


  const calculateAverageVolume = (radius1: number, radius2: number, radius3: number): number => {
    const volume1 = calculateSphereVolume(radius1);
    const volume2 = calculateSphereVolume(radius2);
    const volume3 = calculateSphereVolume(radius3);
    return (volume1 + volume2 + volume3) / 3;
  };

  const performCalculation = (): void => {
    const config = calculationConfigs[calculationType];
    let calculatedResult = 0;
    let calculation = '';

    try {
      switch (calculationType) {
        case 'volume':
          if (!inputs.radius1) {
            throw new Error("Введите радиус шара");
          }
          const radius = parseFloat(inputs.radius1);
          if (isNaN(radius) || radius <= 0) {
            throw new Error("Введите корректный радиус");
          }
          calculatedResult = calculateSphereVolume(radius);
          calculation = `V = (4/3) × π × ${radius}³`;
          break;

        case 'average':
          if (!inputs.radius1 || !inputs.radius2 || !inputs.radius3) {
            throw new Error("Введите все три радиуса");
          }
          const r1 = parseFloat(inputs.radius1);
          const r2 = parseFloat(inputs.radius2);
          const r3 = parseFloat(inputs.radius3);

          if (isNaN(r1) || isNaN(r2) || isNaN(r3) || r1 <= 0 || r2 <= 0 || r3 <= 0) {
            throw new Error("Введите корректные значения радиусов");
          }

          calculatedResult = calculateAverageVolume(r1, r2, r3);
          const v1 = calculateSphereVolume(r1);
          const v2 = calculateSphereVolume(r2);
          const v3 = calculateSphereVolume(r3);
          calculation = `Z = (${v1.toFixed(2)} + ${v2.toFixed(2)} + ${v3.toFixed(2)}) / 3`;
          break;

        default:
          throw new Error("Неизвестный тип расчета");
      }

      const historyItem: CalculationHistory = {
        type: config.name,
        result: calculatedResult.toFixed(2),
        calculation,
        timestamp: new Date().toLocaleTimeString(),
      }

      setResult(calculatedResult);
      setHistory(prev => [historyItem, ...prev.slice(0, 9)]);
    } catch (error) {
      Alert.alert('Ошибка', (error as Error).message);
    }
  }

  const clearInputs = (): void => {
    setInputs({
      radius1: '',
      radius2: '',
      radius3: ''
    });
    setResult(null);
  };

  const clearHistory = () => {
    setHistory([]);
  }

  const handleCalculationTypeChange = (newType: CalculationType) => {
    setCalculationType(newType);
    clearInputs();
  }

  const handleInputChange = (key: keyof SphereInputs, value: string) => {
    setInputs(prevState => ({ ...prevState, [key]: value }));
  }

  const renderInputs = (): JSX.Element => {
    const config = calculationConfigs[calculationType];
    return (
        <View style={styles.inputGroup}>
          {config.inputs.map((input) => (
              <InputField
                  key={input.key}
                  placeholderText={input.placeholder}
                  value={inputs[input.key]}
                  label={input.label}
                  onChangeText={(text) => handleInputChange(input.key, text)} />
          ))}
        </View>
    )
  }

  const currentConfig = calculationConfigs[calculationType];

  return (
      <KeyboardAvoidingView style={styles.container}
                            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView style={styles.scrollView}
                    showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Калькулятор объемов шаров</Text>

          <View style={styles.calculationSelector}>
            <Text style={styles.sectionTitle}>Выберите расчет</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}
                        style={styles.calculationScroll}>
              {(Object.keys(calculationConfigs) as CalculationType[]).map((type) => (
                  <CalculationButton
                      key={type}
                      calculationType={calculationConfigs[type].name}
                      isActive={calculationType == type}
                      onPress={() => handleCalculationTypeChange(type)} />
              ))}
            </ScrollView>

            <View style={styles.formulaSection}>
              <Text style={styles.formulaLabel}>Формула расчета:</Text>
              <Text style={styles.formulaText}>{currentConfig.formula}</Text>
              <Text style={styles.descriptionText}>{currentConfig.description}</Text>
            </View>

            <View style={styles.inputSection}>
              <Text style={styles.sectionTitle}>Параметры</Text>
              {renderInputs()}
            </View>

            <View style={styles.buttonGroup}>
              <TouchableOpacity style={styles.calculateButton}
                                onPress={performCalculation}>
                <Text style={styles.calculateButtonText}>Рассчитать</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.clearButton}
                                onPress={clearInputs}>
                <Text style={styles.clearButtonText}>Очистить</Text>
              </TouchableOpacity>
            </View>

            {result !== null && (
                <View style={styles.resultSection}>
                  <Text style={styles.resultTitle}>Результат:</Text>
                  <Text style={styles.resultValue}>
                    {calculationType === 'volume' ?
                        `V = ${result.toFixed(2)}` :
                        `Z = ${result.toFixed(2)}`}
                  </Text>
                  {calculationType === 'average' && (
                      <Text style={styles.additionalInfo}>
                        Объемы шаров: V₁ = {calculateSphereVolume(parseFloat(inputs.radius1)).toFixed(2)},
                        V₂ = {calculateSphereVolume(parseFloat(inputs.radius2)).toFixed(2)},
                        V₃ = {calculateSphereVolume(parseFloat(inputs.radius3)).toFixed(2)}
                      </Text>
                  )}
                </View>
            )}

            {history.length > 0 && (
                <View style={styles.historySection}>
                  <View style={styles.historyHeader}>
                    <Text style={styles.sectionTitle}>История расчетов</Text>
                    <TouchableOpacity onPress={clearHistory}>
                      <Text style={styles.clearHistoryText}>Очистить</Text>
                    </TouchableOpacity>
                  </View>
                  {history.map((item, index) => (
                      <HistoryItem item={item} key={index} />
                  ))}
                </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5"
  },
  scrollView: {
    flex: 1,
    padding: 20,
    paddingTop: 60
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: '#333',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
    color: '#444',
  },
  calculationSelector: {
    marginBottom: 25,
  },
  calculationScroll: {
    marginHorizontal: -5
  },
  formulaSection: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 25,
    borderLeftWidth: 4,
    borderLeftColor: "#FF9500"
  },
  formulaLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: '#666',
    marginBottom: 5
  },
  formulaText: {
    fontSize: 16,
    fontWeight: "600",
    color: '#FF9500',
    fontStyle: 'italic',
    marginBottom: 5
  },
  descriptionText: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic'
  },
  inputSection: {
    marginBottom: 25,
  },
  inputGroup: {
    gap: 5,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 25,
  },
  calculateButton: {
    flex: 2,
    backgroundColor: '#007AFF',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  calculateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  clearButton: {
    flex: 1,
    backgroundColor: '#ff3b30',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#ff3b30',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  resultSection: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#34C759',
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#666',
  },
  resultValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#34C759',
    marginBottom: 10,
  },
  additionalInfo: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
  historySection: {
    marginBottom: 25,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  clearHistoryText: {
    color: '#ff3b30',
    fontSize: 14,
    fontWeight: '500',
  }
})
