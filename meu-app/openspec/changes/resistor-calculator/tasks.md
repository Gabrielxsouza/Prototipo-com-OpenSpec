## 1. Foundation & Logic

- [ ] 1.1 Create `src/utils/resistorUtils.ts` with color-to-value mapping constants for 4-band resistors.
- [ ] 1.2 Implement `calculateResistance` function to handle first two digits and multiplier.
- [ ] 1.3 Implement `getTolerance` function for the 4th band.
- [ ] 1.4 Implement `formatResistance` function to add SI prefixes (kΩ, MΩ).
- [ ] 1.5 Create unit tests for calculation and formatting logic to ensure accuracy.

## 2. User Interface Implementation

- [ ] 2.1 Create `src/screens/ResistorCalculatorScreen.tsx` with a dark-themed container.
- [ ] 2.2 Develop a custom `BandSelector` component for picking colors.
- [ ] 2.3 Layout the four `BandSelector` components on the main screen.
- [ ] 2.4 Add a `ResistorVisual` component that shows a graphic of a resistor with the selected color bands.
- [ ] 2.5 Implement the results display area showing total resistance and tolerance.

## 3. State & Integration

- [ ] 3.1 Initialize state with default resistor values (e.g., 470Ω Gold).
- [ ] 3.2 Connect the `BandSelector` change events to update the screen state.
- [ ] 3.3 Integrate the calculation and formatting utilities with the UI state for real-time updates.

## 4. Verification

- [ ] 4.1 Verify layout responsiveness on different screen dimensions.
- [ ] 4.2 Validate all scenarios defined in the specifications.
- [ ] 4.3 Perform a final UI pass for "clean and modern" aesthetic consistency.
