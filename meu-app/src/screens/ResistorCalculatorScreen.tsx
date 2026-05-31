import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { 
  ResistorColor, 
  DIGIT_COLORS, 
  MULTIPLIER_COLORS, 
  TOLERANCE_COLORS, 
  calculateResistance, 
  getTolerance, 
  formatResistance 
} from '../utils/resistorUtils';
import { BandSelector } from '../components/BandSelector';
import { ResistorVisual } from '../components/ResistorVisual';

const ResistorCalculatorScreen: React.FC = () => {
  const [band1, setBand1] = useState<ResistorColor>('yellow');
  const [band2, setBand2] = useState<ResistorColor>('violet');
  const [band3, setBand3] = useState<ResistorColor>('brown');
  const [band4, setBand4] = useState<ResistorColor>('gold');

  const resistanceValue = useMemo(() => 
    calculateResistance(band1, band2, band3), 
    [band1, band2, band3]
  );

  const formattedResistance = useMemo(() => 
    formatResistance(resistanceValue), 
    [resistanceValue]
  );

  const toleranceValue = useMemo(() => 
    getTolerance(band4), 
    [band4]
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Resistor Calculator</Text>
          <Text style={styles.subtitle}>4-Band Resistor</Text>
        </View>

        <View style={styles.visualContainer}>
          <ResistorVisual 
            band1={band1} 
            band2={band2} 
            band3={band3} 
            band4={band4} 
          />
        </View>

        <View style={styles.resultContainer}>
          <Text style={styles.resistanceLabel}>{formattedResistance}</Text>
          <Text style={styles.toleranceLabel}>±{toleranceValue}% Tolerance</Text>
        </View>

        <View style={styles.selectorsContainer}>
          <BandSelector 
            label="Band 1 (1st Digit)" 
            selectedColor={band1} 
            availableColors={DIGIT_COLORS} 
            onSelect={setBand1} 
          />
          <BandSelector 
            label="Band 2 (2nd Digit)" 
            selectedColor={band2} 
            availableColors={DIGIT_COLORS} 
            onSelect={setBand2} 
          />
          <BandSelector 
            label="Band 3 (Multiplier)" 
            selectedColor={band3} 
            availableColors={MULTIPLIER_COLORS} 
            onSelect={setBand3} 
          />
          <BandSelector 
            label="Band 4 (Tolerance)" 
            selectedColor={band4} 
            availableColors={TOLERANCE_COLORS} 
            onSelect={setBand4} 
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  scrollContent: {
    padding: 20,
    alignItems: 'center',
  },
  header: {
    alignSelf: 'stretch',
    marginTop: 20,
    marginBottom: 10,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#FFFFFF',
    fontSize: 16,
    opacity: 0.6,
  },
  visualContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultContainer: {
    backgroundColor: '#1E1E1E',
    width: '100%',
    padding: 25,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  resistanceLabel: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: 'bold',
  },
  toleranceLabel: {
    color: '#FFFFFF',
    fontSize: 18,
    opacity: 0.8,
    marginTop: 5,
  },
  selectorsContainer: {
    alignSelf: 'stretch',
  },
});

export default ResistorCalculatorScreen;
