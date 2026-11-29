<!-- source: built-in-reference -->
# Engineering Metrology Reference Notes

## 1. Fundamental Concepts: Measurement, Accuracy, and Precision
- **Metrology**: The science of measurement, encompassing standards, calibration, dimensional verification, instruments, and error control in manufacturing and inspection.
- **Accuracy**: How close a measured value is to the **true or accepted standard value**. High accuracy requires minimal systematic error (bias).
- **Precision (Repeatability)**: How closely repeated measurements of the same quantity under identical conditions **agree with each other**, regardless of how close they are to the true value.
  - Example: Shooting darts tightly clustered near one edge of a board shows **high precision, low accuracy**; darts evenly scattered tightly around the bullseye show **high accuracy and high precision**.
- **Resolution (Least Count)**: The smallest change in input/dimension that a measuring instrument can reliably indicate or discriminate.
- **Sensitivity**: Ratio of change in instrument output signal (scale movement) to the change in measured input quantity.

## 2. Measurement Errors
- **Systematic Errors** (Bias / Determinate Errors): Consistent, repeatable deviations with constant sign/magnitude caused by zero offset, instrument wear, temperature drift away from standard reference \(20^\circ\text{C}\), parallax, or improper calibration. Can be quantified and corrected via calibration curves.
- **Random Errors** (Accidental / Indeterminate Errors): Unpredictable scatter around the mean due to vibration, thermal fluctuation, friction, or slight operator judgment differences. Cannot be calibrated out individually, but reduced by statistical averaging across multiple readings.
- **Abbe Principle (Sine Principle of Alignment)**: For maximum accuracy in linear metrology, the measurement axis (scale/laser axis) must be **collinear** with the axis of the dimension being measured (e.g., micrometer is Abbe-compliant; vernier caliper introduces an Abbe offset error).

## 3. Limit Gauges & Taylor's Principle
- Limit gauges check whether manufactured parts fall within tolerance limits without necessarily reading an exact numerical dimension.
- **GO Gauge**: Checks the **Maximum Material Condition (MMC)** — smallest hole (Lower Limit) or largest shaft (Upper Limit) — ensuring assembly clearance/fit across the full length of engagement.
- **NO-GO (NOT-GO) Gauge**: Checks the **Least Material Condition (LMC)** — largest hole (Upper Limit) or smallest shaft (Lower Limit) — verifying individual features do not exceed looseness limits.
- **Taylor's Principle of Gauge Design**:
  1. A **GO gauge** should be full-form and check as many dimensions/features simultaneously as possible over the full engagement length.
  2. A **NO-GO gauge** should check **one dimension at a time** (minimal length/line contact) so out-of-roundness or taper cannot mask a local violation.

## 4. Coordinate Measuring Machine (CMM)
- **Definition**: A high-precision electromechanical 3D inspection system that measures physical object geometry by sensing discrete points across surfaces relative to an orthogonal \(X, Y, Z\) coordinate frame.
- **Core Subsystems**:
  1. **Mechanical Structure**: Rigid granite bed and bridge, cantilever, column, or horizontal-arm frame with frictionless air bearings to maintain thermal/structural stability.
  2. **Probing System**: Contact touch-trigger probes, continuous analog scanning probes, or non-contact laser/optical probes detecting exact surface touch points.
  3. **Displacement Transducers**: High-resolution glass or optical linear scales (and laser interferometers) tracking \(X, Y, Z\) slide positions to sub-micrometer resolution.
  4. **Drive & Control Unit + Metrology Software**: CNC/manual drives paired with software fitting geometric primitives (planes, cylinders, circles, cones) and evaluating GD&T tolerances (flatness, cylindricity, concentricity, true position).
- **Advantages**: Single setup for complex GD&T features, automated CNC inspection routines, digital CAD-to-part comparison, and reduced fixture dependency.

## 5. Surface Roughness Measurement
- Machining processes leave microscopic peaks and valleys (roughness, waviness, lay, flaws).
- **\(R_a\) (Center Line Average / Arithmetic Mean Roughness)**: Arithmetic average of the absolute departures \(|y(x)|\) from the mean line over sampling length \(L\):
  \[
  R_a = \frac{1}{L}\int_0^L |y(x)|\,dx \approx \frac{1}{n}\sum_{i=1}^{n} |y_i|
  \]
- **\(R_z\) (Ten-Point / Mean Peak-to-Valley Height)**: Average vertical distance between the highest peaks and lowest valleys across sampling lengths.
- Measured via contact stylus profilometers (diamond stylus tracing vertical deflections over a cut-off length) or optical interferometers.
