<!-- source: built-in-reference -->
# Mechanics of Machines Reference Notes

## 1. Velocity & Acceleration Analysis (Including Coriolis Acceleration)
- **Relative Velocity Method**: For two points \(A\) and \(B\) on the same rigid link of length \(r_{AB}\) rotating at angular velocity \(\omega\):
  \[
  \mathbf{v}_B = \mathbf{v}_A + \mathbf{v}_{B/A}, \qquad v_{B/A} = \omega \cdot r_{AB} \perp AB
  \]
- **Instantaneous Center (IC) Method**: A point common to two bodies having the same linear velocity in both magnitude and direction at that instant. By **Kennedy's (Aronhold-Kennedy) Theorem**, any three bodies having plane motion relative to each other have **three instantaneous centers lying on a single straight line**. Number of ICs in an \(n\)-link mechanism:
  \[
  N = \frac{n(n - 1)}{2}
  \]
- **Acceleration Components**:
  - **Centripetal (Normal) Acceleration**: \(a^n = \omega^2 r = \frac{v^2}{r}\), directed radially inward toward the center of rotation.
  - **Tangential Acceleration**: \(a^t = \alpha r\), perpendicular to the link.
- **Coriolis Component of Acceleration**: Occurs whenever a slider moves with velocity \(v_{rel}\) along a link/guide rotating with angular velocity \(\omega\):
  \[
  a_c = 2\,\omega\,v_{rel}
  \]
  - **Direction Rule**: Rotate the relative velocity vector \(\mathbf{v}_{rel}\) by \(90^\circ\) in the **sense of \(\omega\)** (same direction as the link's angular velocity). Critical in crank-and-slotted-lever quick-return velocity/acceleration analysis.

## 2. Cams and Followers
- **Definition**: A cam is a reciprocating, oscillating, or rotating machine element that imparts desired predetermined motion to another element (the follower) through direct mechanical contact (higher pair).
- **Follower Classification**:
  - By shape: Knife-edge follower, Roller follower (low wear/friction), Flat-faced (mushroom) follower, Spherical-faced follower.
  - By motion: Reciprocating (translating) follower, Oscillating follower.
  - By line of motion relative to cam center: Radial (in-line) follower vs Offset follower.
- **Key Cam Terminology**:
  - **Base Circle**: Smallest circle drawn from cam center tangent to the cam pitch profile.
  - **Trace Point**: Reference point on follower (knife edge, roller center) generating the pitch curve.
  - **Pressure Angle (\(\phi\))**: Angle between direction of follower motion and the normal to the pitch curve. Kept below ~\(30^\circ\) to avoid side-thrust jamming.
  - **Lift / Stroke**: Maximum follower displacement from dwell.
- **Standard Follower Motion Profiles**: Uniform velocity (high shock at ends), Simple Harmonic Motion (SHM — smooth for moderate speeds), Uniform Acceleration & Retardation (UARM), Cycloidal motion (zero jerk discontinuity at ends, ideal for high-speed cams).

## 3. Gears, Flywheels, and Governors
- **Law of Gearing**: For constant angular velocity ratio between meshing gear teeth, the common normal at the point of contact must always pass through a fixed point (**pitch point**) on the line of centers. Involute tooth profiles satisfy this automatically even with slight center-distance variations.
- **Flywheel vs Governor**:
  - **Flywheel**: Controls **cyclic speed fluctuations within a single engine/machine cycle** caused by fluctuating turning-moment (torque) output by storing and releasing kinetic energy:
    \[
    \Delta E = I\,\omega^2\,C_s = m\,k^2\,\omega^2\,C_s
    \]
    where \(C_s = \frac{\omega_1 - \omega_2}{\omega}\) is the coefficient of fluctuation of speed.
  - **Governor**: Controls **mean speed over longer intervals** by regulating working fluid/fuel supply whenever external load varies (e.g., Watt, Porter, Hartnell governors).
