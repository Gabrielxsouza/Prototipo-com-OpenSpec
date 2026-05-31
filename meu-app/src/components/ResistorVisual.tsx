import React from 'react';
import { View, StyleSheet } from 'react-native';
import { ResistorColor, COLOR_MAP } from '../utils/resistorUtils';

interface ResistorVisualProps {
  band1: ResistorColor;
  band2: ResistorColor;
  band3: ResistorColor;
  band4: ResistorColor;
}

export const ResistorVisual: React.FC<ResistorVisualProps> = ({
  band1,
  band2,
  band3,
  band4,
}) => {
  return (
    <View style={styles.container}>
      {/* Resistor Body */}
      <View style={styles.body}>
        <View style={[styles.band, { backgroundColor: COLOR_MAP[band1].hex, left: '15%' }]} />
        <View style={[styles.band, { backgroundColor: COLOR_MAP[band2].hex, left: '35%' }]} />
        <View style={[styles.band, { backgroundColor: COLOR_MAP[band3].hex, left: '55%' }]} />
        <View style={[styles.band, { backgroundColor: COLOR_MAP[band4].hex, right: '15%' }]} />
      </View>
      {/* Wires */}
      <View style={[styles.wire, { left: -40 }]} />
      <View style={[styles.wire, { right: -40 }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 60,
    width: 200,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 40,
  },
  body: {
    height: 50,
    width: 180,
    backgroundColor: '#D2B48C', // Tan color for resistor body
    borderRadius: 25,
    position: 'relative',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  wire: {
    position: 'absolute',
    height: 4,
    width: 60,
    backgroundColor: '#A9A9A9',
    zIndex: -1,
  },
  band: {
    position: 'absolute',
    height: '100%',
    width: 15,
  },
});
