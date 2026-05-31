## ADDED Requirements

### Requirement: Dark-Themed User Interface
The system SHALL display a user interface with a dark background and high-contrast text for clarity.

#### Scenario: App Launch
- **WHEN** the app is opened
- **THEN** the background SHALL be dark (e.g., #121212) and the text SHALL be light/white

### Requirement: Interactive Color Selectors
The system SHALL provide four interactive selectors (e.g., Picker or custom buttons) for Band 1, Band 2, Band 3 (Multiplier), and Band 4 (Tolerance).

#### Scenario: Selecting a color for Band 1
- **WHEN** the user selects "Red" for Band 1
- **THEN** the internal state for Band 1 SHALL update to the value 2

### Requirement: Automatic Result Display
The system SHALL automatically calculate and display the updated resistance and tolerance values whenever any color band selection changes.

#### Scenario: Changing any color band
- **WHEN** any of the 4 color bands are changed
- **THEN** the calculated resistance and tolerance labels SHALL update instantly without a manual "Calculate" button
