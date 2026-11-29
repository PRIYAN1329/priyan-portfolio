<!-- source: built-in-reference -->
# Kinematics of Machinery Reference Notes

## 1. Kinematic Link, Chain, and Mechanism
- **Kinematic Link (Element)**: A resistant body (or assembly of resistant bodies) having relative motion with respect to other parts of a machine. Types include binary links (2 joints), ternary links (3 joints), and quaternary links (4 joints).
- **Kinematic Pair**: A joint connecting two kinematic links that permits relative motion between them.
  - **Lower Pairs** (surface/area contact): Sliding pair (prismatic joint, DOF = 1), Turning/Revolute pair (pin joint, DOF = 1), Cylindrical pair (DOF = 2), Screw pair (helical, DOF = 1), Spherical pair (ball-and-socket, DOF = 3), Planar pair (DOF = 3).
  - **Higher Pairs** (point or line contact): Cam and follower, toothed gear teeth in mesh, ball/roller bearings, belt and pulley.
- **Kinematic Chain**: An assembly of kinematic links joined together such that relative motion is completely or successfully constrained.
- **Mechanism**: A kinematic chain in which one link is fixed (called the frame/ground link) to transmit or transform constrained motion.

## 2. Degrees of Freedom (Mobility) — Gruebler's & Kutzbach Equations
For a planar mechanism with \(n\) total links (including 1 fixed frame):
- **Kutzbach Criterion (Planar)**:
  \[
  F = 3(n - 1) - 2j - h
  \]
  where:
  - \(F\) = Degrees of freedom (mobility)
  - \(n\) = Total number of links (including fixed link)
  - \(j\) = Number of lower pairs (1-DOF binary joints such as pin or sliding joints)
  - \(h\) = Number of higher pairs (2-DOF joints such as cam-follower or gear mesh)
- **Gruebler's Equation**: Special case of Kutzbach's criterion for planar mechanisms having **only lower pairs** (\(h = 0\)) and constrained single-DOF motion (\(F = 1\)):
  \[
  3n - 2j - 4 = 0 \quad (\text{since } 3(n-1) - 2j = 1)
  \]
- Special cases:
  - \(F = 0\): Rigid structure / locked frame (e.g., 3-bar triangular truss: \(n=3, j=3 \implies F = 3(2) - 6 = 0\)).
  - \(F = 1\): Constrained planar mechanism (single input drives deterministic motion, e.g., 4-bar linkage: \(n=4, j=4 \implies F = 3(3) - 8 = 1\)).
  - \(F < 0\): Superstructure (statically indeterminate truss).
  - \(F = 2\): Unconstrained mechanism requiring two independent inputs (differential / 5-bar linkage).

## 3. Four-Bar Mechanism & Grashof's Law
- **Definition**: The simplest closed-loop movable planar linkage consisting of **four rigid links** connected by **four turning (revolute) pairs**: frame (fixed link), input crank/rocker, coupler (connecting rod), and output rocker/follower.
- **Grashof's Law**: For a planar four-bar linkage with shortest link \(s\), longest link \(l\), and intermediate links \(p, q\):
  - At least one link can make a complete \(360^\circ\) revolution relative to another link **if and only if**:
    \[
    s + l \le p + q
    \]
- **Inversions of a Grashof Four-Bar Chain** (\(s + l < p + q\)):
  1. **Crank-Rocker Mechanism** (link adjacent to shortest link is fixed): Shortest link becomes continuous crank; opposite link oscillates (e.g., windshield wiper linkage).
  2. **Double-Crank / Drag-Link Mechanism** (shortest link \(s\) is fixed): Both adjacent links rotate fully (e.g., rotary coupling drives).
  3. **Double-Rocker Mechanism** (link opposite to shortest link \(s\) is fixed): Neither grounded link makes full turns; coupler rotates continuously (e.g., steering geometry).
- If \(s + l > p + q\), it is a **Non-Grashof** chain (triple-rocker — no link completes a full revolution).

## 4. Slider-Crank & Double Slider-Crank Mechanisms
- **Single Slider-Crank Chain**: Four links with 3 turning pairs and 1 sliding pair (\(n=4, j=4, F=1\)).
  - *Crank-connecting rod-slider inversion*: IC engine reciprocating piston and reciprocating compressors.
  - **Crank and Slotted Lever Quick-Return Mechanism**: Obtained by fixing the connecting rod in a slider-crank chain. Forward cutting stroke takes larger crank angle \(\beta\) and slower speed; return stroke takes smaller crank angle \(\alpha\) at higher speed:
    \[
    \frac{\text{Time of cutting stroke}}{\text{Time of return stroke}} = \frac{\beta}{\alpha} = \frac{360^\circ - \alpha}{\alpha}, \qquad \cos\left(\frac{\alpha}{2}\right) = \frac{CB}{AC}
    \]
    where \(AC\) = distance between fixed centers (crank center \(C\) to slotted lever pivot \(A\)) and \(CB\) = crank radius.
  - **Whitworth Quick-Return Mechanism**: Obtained by fixing the crank link in a slider-crank chain.
  - **Oscillating Cylinder Engine**: Turning link or cylinder oscillates about fixed pivot.
- **Double Slider-Crank Chain** (2 turning pairs + 2 sliding pairs):
  - **Elliptical Trammel** (slotted guide fixed): Every point on connecting bar traces an ellipse.
  - **Scotch Yoke Mechanism**: Converts uniform rotational crank motion directly into pure simple harmonic reciprocating motion.
  - **Oldham's Coupling**: Connects two parallel misaligned shafts at constant angular velocity ratio \(1:1\).
