---
title: Superconducting MOC
type: moc
technology_family: Superconducting
note_count: 20
last_updated: '2026-11-24'
generated_by: pipeline-moc-v1
---

Curated map of Zoo entries in the **Superconducting** family.

## Entries

| Entry | Type | Status |
|---|---|---|
| [[tunable-coupler]] | coupling | demonstrated |
| [[binomial-codes]] | encoding | demonstrated |
| [[circuit-qed]] | infrastructure | demonstrated |
| [[0-pi-qubit]] | qubit | demonstrated |
| [[bifluxon-qubit]] | qubit | demonstrated |
| [[blochnium]] | qubit | demonstrated |
| [[cat-codes]] | qubit | demonstrated |
| [[cooper-pair-box-charge-qubit]] | qubit | demonstrated |
| [[cos2phi-qubit]] | qubit | demonstrated |
| [[dual-rail-superconducting-qubit]] | qubit | demonstrated |
| [[flux-qubit]] | qubit | demonstrated |
| [[fluxonium]] | qubit | demonstrated |
| [[gmon]] | qubit | demonstrated |
| [[heavy-fluxonium-qubit]] | qubit | demonstrated |
| [[kerr-cat-qubit]] | qubit | demonstrated |
| [[mergemon]] | qubit | demonstrated |
| [[phase-qubit]] | qubit | demonstrated |
| [[transmon]] | qubit | demonstrated |
| [[unimon-qubit]] | qubit | demonstrated |
| [[xmon]] | qubit | demonstrated |

## Composition

- coupling: 1
- encoding: 1
- infrastructure: 1
- qubit: 17

<!-- CURATED -->

## Conceptual anchors

- [[charge-noise-in-superconducting-qubits]] and [[charge-noise-sweet-spot]] explain the CPB → transmon → protected-superconducting arc.
- [[josephson-junction-as-nonlinear-element]] is the common circuit primitive behind nearly every qubit in this family.
- [[jaynes-cummings-in-circuits]], [[dispersive-readout-mechanism]], and [[resonator-as-quantum-bus]] are the shared circuit-QED infrastructure layer.
- [[bosonic-code-hierarchy]] explains why `cat-codes`, `gkp-codes`, and `binomial-codes` are related but not interchangeable.

## Four-branch reading map

| Branch | What it is really optimizing | Best entry points | Evergreen lens |
|---|---|---|---|
| Baseline circuit-QED branch | Fast microwave control, scalable readout, and tunable two-qubit gates in a weakly anharmonic artificial atom stack | `transmon`, `xmon`, `gmon`, `tunable-coupler`, `circuit-qed` | [[josephson-junction-as-nonlinear-element]], [[dispersive-readout-mechanism]], [[resonator-as-quantum-bus]] |
| Protected-circuit branch | Suppress sensitivity before decoding by reshaping the circuit landscape or exploiting duality | `fluxonium`, `heavy-fluxonium-qubit`, `blochnium`, `0-pi-qubit`, `cos2phi-qubit`, `bifluxon-qubit` | [[charge-noise-sweet-spot]], [[coherence-time-hierarchy]], [[noise-bias-and-asymmetric-error-channels]] |
| Bosonic / oscillator branch | Push error correction partly into a long-lived cavity mode instead of a single anharmonic junction mode | `bosonic-qubit`, `cat-codes`, `kerr-cat-qubit`, `gkp-codes`, `binomial-codes` | [[bosonic-code-hierarchy]], [[noise-bias-and-asymmetric-error-channels]], [[erasure-error-vs-pauli-error]] |
| Rail / erasure branch | Turn dominant relaxation or leakage events into flagged faults that the decoder can exploit | `dual-rail-superconducting-qubit` | [[erasure-error-vs-pauli-error]], [[threshold-theorem]] |

A useful routing rule is that `circuit-qed` is **infrastructure, not a peer qubit**. Enter it when the live question is about readout, coupling, resonators, or cavity-mediated control. Enter `transmon`, `fluxonium`, `blochnium`, or the bosonic-code notes when the live question is what degree of freedom is actually carrying the logical information.

## Baseline lineage and role separation

The baseline branch is easy to misread as a flat list of competing qubits. It is better understood as a lineage plus two architecture layers:

| Entry | Role in the graph | What changed relative to its nearest neighbor |
|---|---|---|
| [[cooper-pair-box-charge-qubit]] | charge-qubit ancestor | exposed the coherent Josephson-charge degree of freedom, but also the charge-dispersion problem that motivated the transmon |
| [[transmon]] | dominant encoding baseline | moved to large $E_J/E_C$ so charge dispersion falls exponentially while usable anharmonicity remains |
| [[xmon]] | planar layout descendant | kept the transmon Hamiltonian and changed capacitor geometry and connectivity for 2D integration |
| [[gmon]] | packaged qubit-plus-coupler architecture | added a flux-tunable interaction path to Xmon-style qubits so coupling can cross through zero rather than remain always on |
| [[tunable-coupler]] | reusable coupling component | abstracts the interaction element away from any one qubit layout; compare it on ON/OFF ratio, parasitic $ZZ$, and gate path, not as an encoding |
| [[circuit-qed]] | readout and bus infrastructure | supplies resonators, dispersive measurement, Purcell engineering, and mediated coupling around the qubit |
| [[mergemon]] | compact materials / participation variant | kept transmon-like encoding but merged most shunt capacitance into the junction, trading footprint against concentrated dielectric participation |
| [[unimon-qubit]] | distributed-mode alternative | placed one junction inside a grounded resonator mode, avoiding an isolated charge island and obtaining a flux sweet spot with positive anharmonicity |
| [[phase-qubit]] | historical control-and-measurement branch | used a shallow tilted-washboard well and state-selective escape to demonstrate tomography and multi-qubit entanglement, but destructive readout and the absence of a flux sweet spot made it a poor processor endpoint |
| [[flux-qubit]] | persistent-current branch | encoded in opposite circulating-current states, preserving strong magnetic coupling and large anharmonicity while trading against flux-noise sensitivity |

This separation prevents three category errors: treating `xmon` as a new encoding instead of a transmon layout, treating `tunable-coupler` or `circuit-qed` as peer qubits, and treating `mergemon` as a protection mechanism rather than a compactness-and-participation trade. When the comparison is about the **carrier Hamiltonian**, start with `cooper-pair-box-charge-qubit`, `transmon`, `unimon-qubit`, `phase-qubit`, or `flux-qubit`. When it is about **processor wiring**, start with `xmon`, `gmon`, `tunable-coupler`, or `circuit-qed`.

## Coupling-resource routing matrix

The baseline branch also mixes an interaction mechanism, a packaged processor lineage, and a reusable component. Route by **what is being claimed to create and control the two-qubit interaction**, not by the fact that all three use circuit-QED language.

| Graph route | Architectural role | Interaction control | Evidence that matters | Failure mode not captured by ON-state gate fidelity |
|---|---|---|---|---|
| [[circuit-qed]] → [[resonator-as-quantum-bus]] | Shared electromagnetic infrastructure and the passive virtual-photon bus mechanism | Qubit frequencies, detunings, and fixed qubit–mode couplings set the effective exchange | Coherent state transfer or an entangling operation between qubits sharing the mode, with the mediator disentangled at gate end | Always-on exchange / $ZZ$, mode crowding, Purcell loss, and spectator participation |
| [[gmon]] | Historically specific Xmon-plus-tunable-coupling processor architecture | A dedicated flux-controlled coupling element switches the pair interaction while preserving the qubit lineage | Demonstrated coupling through zero, fast pair gates, and deployment in a larger calibrated lattice | The architecture name alone does not establish a quiet idle point, simultaneous operation, or low spectator error |
| [[tunable-coupler]] | General coupling-component family spanning integrated, separate-mode, floating, multichip, and longer-range variants | Flux or another control coordinate changes direct and mediated interaction paths, often creating a cancellation point | ON/OFF exchange range, residual $ZZ$, leakage, spectator sensitivity, drift, and long-duration / simultaneous gate performance | An exchange zero need not coincide with the $ZZ$ zero; the added mode or nonlinear element brings its own flux noise, crosstalk, and calibration debt |

The hierarchy is therefore: [[circuit-qed]] supplies the multi-mode framework; [[resonator-as-quantum-bus]] isolates the passive shared-mode mechanism; [[gmon]] names one influential packaged architecture; and [[tunable-coupler]] is the broader component class. A resonator-mediated interaction can itself be tunable, but that does not collapse these notes: the routing hinge is whether the claim is about the shared-mode mechanism, the Google/Xmon lineage, or the dedicated switching element and its processor-level error budget.

For idle behavior, keep at least two ledgers. The exchange amplitude controls unwanted excitation swapping, while residual $ZZ$ accumulates conditional phase; their zeros can occur at different biases and can shift when spectators participate. A useful coupler comparison must therefore report the chosen operating point together with both interaction channels, rather than treating “OFF” as a single scalar property.

## What the historical branches actually proved

The charge, phase, and flux branches should not be read as three obsolete labels on the way to the transmon. Each established a different piece of the superconducting-computing stack, and each failed or survived for a different architectural reason.

| Branch | Durable proof | Limiting architecture trade | Where the idea survives |
|---|---|---|---|
| [[cooper-pair-box-charge-qubit]] | coherent control of a circuit-level charge degree of freedom | a narrow charge sweet spot could not prevent strong dephasing across the wider operating manifold | [[transmon]] keeps the same Hamiltonian but flattens charge dispersion across the band |
| [[phase-qubit]] | fast control, single-shot tunneling readout, state tomography, and two- then three-qubit entanglement in a strongly anharmonic well | measurement destroys the stored state, while strong bias dependence and no flux sweet spot left the best cited device at $T_1=1.6\,\mu\text{s}$ and $T_2^*=110\,\text{ns}$ | current-biased junctions remain useful nonlinear systems and threshold detectors, but not a competitive processor-qubit branch |
| [[flux-qubit]] | coherent superposition of macroscopically distinct persistent currents with strong magnetic coupling | the same large persistent current that makes coupling easy also exposes the device to $1/f$ flux noise | C-shunt descendants, fluxonium-adjacent circuit design, and flux-qubit quantum annealing preserve parts of the branch |

The decisive transmon transition was therefore more than a coherence-record race. It combined broad charge-dispersion suppression with nondestructive [[dispersive-readout-mechanism|dispersive readout]] and a reusable [[circuit-qed]] coupling/readout stack. The phase qubit remains important as the branch that proved sophisticated control and entanglement before those processor-level ingredients converged; the flux qubit remains a distinct lineage rather than merely another abandoned precursor.

## Hardware-assisted fault-tolerance routes

- `transmon`, `xmon`, `gmon`, `flux-qubit`, and the broader circuit-QED stack are the baseline branch: improve raw gate and measurement fidelity, then hand off to [[surface-code-logical-qubit]] or [[color-code-logical-qubit]] for architecture-level scaling.
- `bosonic-qubit`, `cat-codes`, `kerr-cat-qubit`, `gkp-codes`, and `binomial-codes` are the oscillator branch: the hardware itself already starts behaving like a logical primitive, so route first through [[bosonic-code-hierarchy]] and then ask whether the win comes from general cavity QEC or from biased-noise protection.
- `0-pi-qubit`, `cos2phi-qubit`, `bifluxon-qubit`, `blochnium`, and `heavy-fluxonium-qubit` are the protected-circuit branch, but they are not interchangeable. The bifluxon uses odd-charge Aharonov-Casher interference in a split CPB to conserve fluxon parity; the others buy protection through different circuit symmetries or parameter regimes.
- [[unimon-qubit]] belongs near the baseline/protected boundary: a single junction embedded in a multimode resonator yields strong anharmonicity at a flux sweet spot, but it is not a parity-protected code.
- `dual-rail-superconducting-qubit` is the erasure-conversion branch: the dominant relaxation event is supposed to leave the codespace in a flagged way, so compare it through [[erasure-error-vs-pauli-error]] rather than only through bare gate fidelity.

## Protected-circuit routing

- `heavy-fluxonium-qubit` is the **nearest-term coherence-first branch**. It still lives squarely inside familiar fluxonium control and readout practice, but uses disjoint-support wavefunctions and sweet-spot operation to suppress matrix elements before the error ever reaches the decoder.
- `blochnium` is the **duality branch**. Read it when the interesting claim is quasicharge physics, large anharmonicity, and flux-dispersion flattening, not maximal passive protection in the 0-π sense.
- `0-pi-qubit` and `cos2phi-qubit` are the **symmetry-engineered protection branch**. Both are experimentally demonstrated, but neither yet eliminates active error correction: the cos(2φ) route strongly suppresses charge-coupled relaxation while present interference-based devices remain flux-noise limited.
- [[bifluxon-qubit]] is the **fluxon-parity branch**, but its two experimental realizations must stay separate. The 2020 split-CPB circuit uses odd-charge Aharonov–Casher interference to suppress single-fluxon tunnelling; the 2024 bifluxon-tunnelling fluxonium uses resonant $4\pi$ phase slips between equal-parity wells at zero flux. The latter is a partially protected fluxonium, not a second-generation measurement of the same split-CPB device.
- `dual-rail-superconducting-qubit` should sit adjacent to this branch, not inside it: the payoff is still lower logical overhead, but via flagged leakage and erasure structure rather than suppressed in-code-space matrix elements.

### Protection-mechanism ledger

The word *protected* hides several physically different claims. Route each branch by the resource that creates the selection rule or flat response, then keep the residual vulnerability attached to that same claim.

| Branch | Protection resource | What is actually suppressed | Residual systems debt |
|---|---|---|---|
| [[heavy-fluxonium-qubit]] | Large phase-space mass, disjoint-support wavefunctions, and half-flux sweet-spot operation | Charge dispersion, first-order flux response at the sweet spot, and selected relaxation matrix elements | Slow/weak control can accompany the same small matrix elements; off-sweet-spot flux noise and a less mature two-qubit stack remain |
| [[blochnium]] | Extreme-inductive Bloch-band regime: no charge island and a flattened lowest-band flux dispersion | Offset-charge sensitivity by construction and first-order flux sensitivity at the sweet spot | The large, low-loss superinductance is a fabrication burden; early echo coherence shows that duality is not the same as full passive protection |
| [[0-pi-qubit]] | Multimode circuit symmetry and exponentially separated wavefunction support in the ideal parameter regime | Local-noise matrix elements, in principle across both relaxation and dephasing channels | Disorder and parameter spread break the symmetry, while protected control and fabrication of the required extreme circuit parameters remain difficult |
| [[cos2phi-qubit]] | A dominant $-E_2\cos(2\phi)$ term and Cooper-pair-parity conservation; see [[cos2phi]] | Charge-coupled transitions between opposite-parity eigenstates | Residual first-harmonic terms break parity, and interference-based implementations can trade charge protection for strong flux-noise sensitivity |
| [[bifluxon-qubit]] | Destructive Aharonov–Casher interference of single-fluxon paths at the odd-charge point | Single-fluxon tunnelling and the associated relaxation matrix element | Junction imbalance and charge-parity jumps reopen the forbidden path; full flux-dephasing protection requires a much stronger superinductive regime than the first demonstration |

This ledger is a mechanism map, not a maturity ranking. A long $T_1$ in heavy fluxonium and a parity selection rule in a cos(2φ) or bifluxon device are evidence for different parts of the error budget. Compare the resulting channels through [[noise-bias-and-asymmetric-error-channels]], and compare any quoted lifetime through [[coherence-time-hierarchy]] before using it as an architectural figure of merit.

### Bifluxon evidence-routing guardrail

| Evidence track | Protection mechanism | What the reported coherence supports | What not to infer |
|---|---|---|---|
| 2020 split-CPB bifluxon | Charge-parity-tuned destructive interference of single-fluxon tunnelling | A roughly tenfold protected-point $T_1$ improvement and a lower bound on charge-noise dephasing | Do not quote the dephasing bound as a protected-state $T_2^*$ record or assume full flux-noise protection was reached |
| 2024 bifluxon-tunnelling fluxonium | Resonant $4\pi$ phase slips coupling equal-parity fluxon wells | $T_1=177\pm3\,\mu\text{s}$ and Hahn-echo $T_2^E=75\pm5\,\mu\text{s}$ for that distinct, partially protected device | Do not transfer these metrics to the 2020 split-CPB architecture or collapse the two circuit mechanisms into one maturity claim |

Use [[coherence-time-hierarchy]] to preserve the $T_\phi$ versus $T_2^*$ versus $T_2^E$ distinction, and [[charge-noise-sweet-spot]] to track which control coordinate is actually protected in each device. The shared word *bifluxon* identifies a fluxon-parity idea, not an interchangeable circuit or metric set.

## Boundary with the super-semi family

Route superconducting descendants to [[super-semi-moc]] only when the semiconductor weak link or Andreev physics becomes part of the qubit's defining control story. If the central claim is still protected superconducting-circuit design, cavity coupling, or oscillator-level encoding, keep it here even when the fabrication stack overlaps materially with hybrid devices.

## Scope boundary

This facet currently mixes bare qubits, bosonic encodings, and enabling infrastructure. Its table is exhaustive within the facet, while the Evergreen links distinguish those different conceptual layers.
