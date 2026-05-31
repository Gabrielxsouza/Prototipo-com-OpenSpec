## Context

This project involves creating a standalone resistor calculator within an existing Expo application. The current application structure includes `src/screens`, `src/components`, and `src/utils`. This new feature will be integrated as a new screen.

## Goals / Non-Goals

**Goals:**
- Provide an accurate 4-band resistor calculator.
- Implement a modern, dark-themed UI.
- Ensure the calculation is reactive to user input.
- Format the result for high readability (e.g., 1.5k Ω instead of 1500 Ohms).

**Non-Goals:**
- Support for 5-band or 6-band resistors.
- Persistent storage of previous calculations.
- Support for SMD (Surface Mount Device) resistor codes.

## Decisions

### Architecture: Component-Based
We will implement the main UI in `src/screens/ResistorCalculatorScreen.tsx`. To keep the code clean, we will extract the calculation logic into a utility module.

### Logic: Utility Module
**Rationale:** Centralizing calculation logic in `src/utils/resistorUtils.ts` makes it easier to test and maintain without UI dependencies.
- **Alternatives Considered:** Keeping logic inside the component (makes it harder to test).

### UI: Custom Color Pickers
**Rationale:** Standard platform pickers can look inconsistent. We will use a custom grid or horizontal scroll of color blocks for each band to ensure a "clean and modern" look as requested.
- **Alternatives Considered:** `@react-native-picker/picker` (harder to style precisely for a "dark and clean" aesthetic).

### State Management: React Hooks
**Rationale:** The state is local to one screen. `useState` for each band and derived state for the final value is the most efficient approach.

## Risks / Trade-offs

- **[Risk]** Interface clutter on smaller mobile devices due to 4 separate selectors.
  - **Mitigation:** Use a layout that stacks selectors vertically or uses a compact modal/bottom-sheet for color selection if space is limited.
- **[Risk]** User confusion over color band sequence.
  - **Mitigation:** Clearly label each selector (Band 1, Band 2, etc.) and provide a visual representation of a resistor that updates its colors.
