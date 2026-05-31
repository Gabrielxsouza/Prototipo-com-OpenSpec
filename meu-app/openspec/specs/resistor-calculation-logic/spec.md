## ADDED Requirements

### Requirement: Calculate Resistance Value
The system SHALL calculate the total resistance value in Ohms using the first two bands as significant digits and the third band as the multiplier (10^n).

#### Scenario: Standard 470 Ohm resistor
- **WHEN** Band 1 is Yellow (4), Band 2 is Violet (7), and Band 3 is Brown (x10)
- **THEN** the calculated resistance SHALL be 470 Ohms

#### Scenario: 10k Ohm resistor
- **WHEN** Band 1 is Brown (1), Band 2 is Black (0), and Band 3 is Orange (x1000)
- **THEN** the calculated resistance SHALL be 10,000 Ohms

### Requirement: Determine Tolerance
The system SHALL determine the tolerance percentage based on the fourth band color.

#### Scenario: Gold tolerance band
- **WHEN** Band 4 is Gold
- **THEN** the tolerance SHALL be ±5%

#### Scenario: Silver tolerance band
- **WHEN** Band 4 is Silver
- **THEN** the tolerance SHALL be ±10%

### Requirement: Format Resistance String
The system SHALL format numeric resistance values into human-readable strings using standard SI suffixes (Ohms, kΩ, MΩ).

#### Scenario: Formatting hundreds
- **WHEN** value is 470
- **THEN** the output string SHALL be "470 Ohms"

#### Scenario: Formatting thousands
- **WHEN** value is 1000
- **THEN** the output string SHALL be "1k Ohm"

#### Scenario: Formatting millions
- **WHEN** value is 2200000
- **THEN** the output string SHALL be "2.2M Ohms"
