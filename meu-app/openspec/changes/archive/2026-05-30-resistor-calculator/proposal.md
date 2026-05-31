## Why

The goal is to provide a simple, intuitive, and visually appealing tool for calculating the resistance and tolerance of 4-band resistors. This solves the problem of manual lookup or calculation errors for electronics hobbyists and students.

## What Changes

- Create a single-screen Expo application for resistor calculation.
- Implement a 4-band color selector interface.
- Add real-time calculation logic that updates as colors are selected.
- Format resistance values into human-readable strings (e.g., 470 Ohms, 1k Ohm, 2.2M Ohms).
- Apply a clean, dark-themed design for better usability and aesthetics.

## Capabilities

### New Capabilities
- `resistor-calculation-logic`: Functions to map color bands to numeric values, calculate total resistance, and format the output.
- `resistor-calculator-ui`: A single-page UI component featuring color band pickers and a results display area.

### Modified Capabilities
- None.

## Impact

- Adds a new screen/component to the Expo project.
- Introduces utility functions for resistor color-to-value mapping.
- No impact on existing features as this is a new standalone tool.
