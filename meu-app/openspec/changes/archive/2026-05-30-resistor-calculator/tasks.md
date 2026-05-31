## 1. Foundation & Logic

- [x] 1.1 Create `src/utils/resistorUtils.ts` with color-to-value mapping constants for 4-band resistors.
- [x] 1.2 Implement `calculateResistance` function to handle first two digits and multiplier.
- [x] 1.3 Implement `getTolerance` function for the 4th band.
- [x] 1.4 Implement `formatResistance` function to add SI prefixes (kΩ, MΩ).
- [x] 1.5 Create unit tests for calculation and formatting logic to ensure accuracy.

## 2. User Interface Implementation

- [x] 2.1 Create `src/screens/ResistorCalculatorScreen.tsx` with a dark-themed container.
- [x] 2.2 Develop a custom `BandSelector` component for picking colors.
- [x] 2.3 Layout the four `BandSelector` components on the main screen.
- [x] 2.4 Add a `ResistorVisual` component that shows a graphic of a resistor with the selected color bands.
- [x] 2.5 Implement the results display area showing total resistance and tolerance.

## 3. State & Integration

- [x] 3.1 Initialize state with default resistor values (e.g., 470Ω Gold).
- [x] 3.2 Connect the `BandSelector` change events to update the screen state.
- [x] 3.3 Integrate the calculation and formatting utilities with the UI state for real-time updates.

## 4. Verification

- [x] 4.1 Verify layout responsiveness on different screen dimensions.
- [x] 4.2 Validate all scenarios defined in the specifications.
- [x] 4.3 Perform a final UI pass for "clean and modern" aesthetic consistency.
