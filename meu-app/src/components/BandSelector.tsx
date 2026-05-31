import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { ResistorColor, COLOR_MAP } from '../utils/resistorUtils';

interface BandSelectorProps {
  label: string;
  selectedColor: ResistorColor;
  availableColors: ResistorColor[];
  onSelect: (color: ResistorColor) => void;
}

export const BandSelector: React.FC<BandSelectorProps> = ({
  label,
  selectedColor,
  availableColors,
  onSelect,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {availableColors.map((color) => (
          <TouchableOpacity
            key={color}
            style={[
              styles.colorBlock,
              { backgroundColor: COLOR_MAP[color].hex },
              selectedColor === color && styles.selectedColorBlock,
            ]}
            onPress={() => onSelect(color)}
          >
            {selectedColor === color && <View style={styles.selectionIndicator} />}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    width: '100%',
  },
  label: {
    color: '#FFFFFF',
    fontSize: 14,
    marginBottom: 8,
    opacity: 0.7,
  },
  scrollContent: {
    paddingRight: 20,
  },
  colorBlock: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginRight: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedColorBlock: {
    borderColor: '#FFFFFF',
    borderWidth: 2,
  },
  selectionIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
    // shadow for visibility on white blocks
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 2,
    elevation: 2,
  },
});
