---
title: Neutral Atom Qubit
entry_type: qubit
technology_family: Neutral Atom
status: demonstrated
figure_reviewed: false
first_proposed_year: 2000
first_demonstrated_year: 2010
keywords:
- neutral atom
- optical tweezer
- ground state
- hyperfine
- alkali
- Rydberg blockade
influence_score: 0.92
last_updated: '2026-12-29'
generated_by: scibok-curation
extracted_by: manual
verified_by: scibok-audit-2026-09-11
figure_renderer: "nano-banana-2"
figure_model: "google/gemini-3.1-flash-image-preview"
figure_provenance: "Figures/neutral-atom-qubit-figure.provenance.json"
---

## Figure

> [!warning] Figure withdrawn pending correction
> The readout sequence shows an atom fluorescing after it was pushed out. The gate diagram also confuses Rydberg states with computational states.

## Description

The neutral atom qubit encodes quantum information in internal states (typically hyperfine ground states) of individual neutral atoms trapped in optical tweezers or optical lattices. Entangling gates exploit strong dipole–dipole interactions via transient excitation to Rydberg states.

In ⁸⁷Rb and ¹³³Cs, two hyperfine ground states can encode the qubit. Microwave or Raman pulses drive rotations between them. The encoding depends on the isotope: ¹⁷¹Yb can use nuclear spin states, whereas ⁸⁸Sr has zero nuclear spin and can use distinct electronic levels instead. [Saffman, pp. 8–10](https://arxiv.org/pdf/2608.30783#page=8)

Tweezer rearrangement lets a processor change which atoms interact. A large array of trapped atoms is not necessarily a register of the same size running entangling gates.

## Hamiltonian

Single-qubit Hamiltonian in the rotating frame:

$$H_{\text{1Q}} = \frac{\hbar\Omega}{2}\sigma_x + \frac{\hbar\Delta}{2}\sigma_z$$

where $\Omega$ is the Rabi frequency and $\Delta$ the detuning.

For resonant drives with real Rabi frequencies, a two-atom model for the driven ground states and their Rydberg partners is:

$$H_{\text{2Q}} = \frac{\hbar\Omega_1}{2}(|g_1\rangle\langle r_1| + \text{h.c.}) + \frac{\hbar\Omega_2}{2}(|g_2\rangle\langle r_2| + \text{h.c.}) + \frac{C_6}{R^6}|r_1 r_2\rangle\langle r_1 r_2|$$

Here $|g_i\rangle$ is the addressed computational state of atom $i$, $|r_i\rangle$ is an auxiliary Rydberg state and $C_6/R^6$ is an energy shift. When $|C_6|/R^6 \gg \hbar\max_i|\Omega_i|$, double excitation is suppressed, not forbidden. With the appropriate pulse sequence and local phase corrections the resulting operation on the **computational** basis is a controlled-Z gate. [Saffman, p. 18](https://arxiv.org/pdf/2608.30783#page=18)

## Motivation

- **Identical qubits:** Every atom of the same species is physically identical — no fabrication disorder, no frequency collisions.
- **Parallelism:** Global pulses can entangle many pairs at once when the atoms interact strongly within each pair but weakly between pairs.
- **Reconfigurable connectivity:** Atom shuttling via tweezer rearrangement enables arbitrary graph connectivity within a single zone.
- **Scalability:** 6,100-atom arrays demonstrated (Manetsch et al. 2025); scaling beyond 10,000 atoms is plausible but requires solving control, cooling, and readout challenges at scale.
- **Mid-circuit operations:** Erasure detection and atom reloading demonstrated, enabling erasure-error conversion and real-time error mitigation.

## Experimental Status

**First Rydberg blockade gate — Isenhower et al. (2010):**
- Demonstrated controlled-NOT gate between two individually trapped ⁸⁷Rb atoms via Rydberg blockade
- Gate fidelity ~73% (limited by atomic motion and laser phase noise)

**Large-scale programmable arrays — Ebadi et al. (2021):**
- 256-atom programmable quantum simulator using ⁸⁷Rb tweezer arrays
- Demonstrated quantum phases of matter and optimization algorithms

**Logical processor — Bluvstein et al. (2024):**
- In ⁸⁷Rb, the authors report 270 ns Rydberg gates and calibrated two-qubit fidelities of 99.3–99.5% under different operating conditions. This range describes physical gates, not logical operations. [Methods, p. 12](https://arxiv.org/pdf/2312.03982#page=12)
- Mid-circuit imaging and feedforward used a separate readout zone. [Fig. 1](https://arxiv.org/pdf/2312.03982#page=2)

**1000+ atom arrays — Pause et al. (2024):**
- 1225-atom ⁸⁷Rb tweezer array with >97% loading efficiency

**Sustained high-fidelity logic — Lin et al. (2026):**
- Two-qubit CZ gate fidelity 99.60% raw, 99.81% with erasure detection
- Sustained fidelity across repeated circuit layers via mid-circuit cooling and atom reloading

**Rigorous 1Q benchmarking — Rozanov et al. (2025):**
- Single-qubit gate fidelity 99.963% via direct randomized benchmarking on a 25-qubit ⁸⁷Rb array

**Large cesium array — Manetsch et al. (2025):**
- Over 6,100 ¹³³Cs atoms occupied 11,998 usable tweezer sites. [Fig. 1](https://arxiv.org/pdf/2403.12021#page=2)
- Coherence-preserving transport with interleaved randomized benchmarking at large scale

**Erasure-detected 2Q gates in ¹⁷¹Yb — Senoo et al. (2025):**
- Error-detected two-qubit gate fidelity 99.78(4)% in metastable qubits via delayed erasure detection
- Coherent mapping of a 20-atom GHZ state between Rydberg and nuclear-spin manifolds

## Key Metrics

| Metric | Value | Notes | Fidelity reference |
|--------|-------|-------|--------------------|
| 1Q gate fidelity | 99.963% | ⁸⁷Rb DRB (25 qubits) | [Rozanov et al. 2025](https://arxiv.org/abs/2509.06881) |
| 2Q gate fidelity (CZ) | 99.81% | With erasure detection (99.60% raw) | [Lin et al. 2026](https://arxiv.org/abs/2603.01612) |
| 2Q gate fidelity (error-detected) | 99.78(4)% | ¹⁷¹Yb metastable qubits | [Senoo et al. 2025](https://arxiv.org/abs/2506.13632) |
| Ramsey dephasing | 14.0(1) ms | ¹³³Cs, fit to the array-averaged signal; averaging individual site decay times instead gives 25.5 ms | [Manetsch et al., Fig. 4b](https://arxiv.org/pdf/2403.12021#page=5) |
| T₂ (XY16) | 12.6(1) s | ¹³³Cs, contrast decay with 12.5 ms between π pulses at [reduced trap depth](https://arxiv.org/pdf/2403.12021#page=28); 3.19(5) s at full depth | [Manetsch et al., Fig. 4c and text](https://arxiv.org/pdf/2403.12021#page=5) |
| Local readout fidelity | ≈99.8% | ⁸⁷Rb, 500 μs imaging; conservative estimate accounting for errors missed by a histogram fit | [Bluvstein et al., Fig. 1c](https://arxiv.org/pdf/2312.03982#page=2) and [Methods](https://arxiv.org/pdf/2312.03982#page=14) |
| Array size | >6,100 atoms | ¹³³Cs, 11,998 usable sites | [Manetsch et al., pp. 1–2](https://arxiv.org/pdf/2403.12021#page=1) |

## Scaling Considerations

- **Connectivity:** Reconfigurable via atom shuttling; effective all-to-all within Rydberg range (~5–10 μm). Longer-range gates require physical atom transport with associated decoherence.
- **Parallelism:** In the Bluvstein processor, atoms at different gate sites were kept at least 10 μm apart to limit unwanted interactions. [Methods](https://arxiv.org/pdf/2312.03982#page=12)
- **Error budget:** Rydberg decay, imperfect blockade, atomic motion and loss all contribute. A gate infidelity is not a per-layer atom-loss probability.
- **Mid-circuit operations:** Erasure detection via shelving to auxiliary states demonstrated; enables erasure-error conversion.

### Limitations & Challenges

- **Gate speed:** Circuit timing includes transport and readout as well as the entangling pulse.
- **Atom loss:** Loss during excitation or imaging can accumulate in deep circuits and require reloading.
- **Probabilistic loading:** Initial tweezer loading is stochastic (~50% per site); defect-free assembly via rearrangement is time-costly and scales with array size.
- **Vacuum requirements:** Ultra-high vacuum (~10⁻¹¹ Torr) systems are large, expensive, and have long pump-down times.
- **Laser noise & stability:** Rydberg excitation requires high-power, frequency-stabilized lasers; laser phase noise is a dominant gate error source.
- **Crosstalk:** At high site densities, residual Rydberg interactions and optical crosstalk between closely spaced tweezers can introduce correlated errors.

## References

### Original proposal
- D. Jaksch et al., "Fast Quantum Gates for Neutral Atoms," [Phys. Rev. Lett. 85, 2208 (2000)](https://doi.org/10.1103/PhysRevLett.85.2208) — [arXiv:quant-ph/0004038](https://arxiv.org/abs/quant-ph/0004038)

### Reviews
- M. Saffman, T. G. Walker, K. Mølmer, "Quantum information with Rydberg atoms," [Rev. Mod. Phys. 82, 2313 (2010)](https://doi.org/10.1103/RevModPhys.82.2313)
- M. Saffman, "Neutral atom quantum computing," [arXiv:2608.30783](https://arxiv.org/abs/2608.30783) (2026)

### Experimental demonstrations
- A. Isenhower et al., "Demonstration of a Neutral Atom Controlled-NOT Quantum Gate," [Phys. Rev. Lett. 104, 010503 (2010)](https://doi.org/10.1103/PhysRevLett.104.010503) — [arXiv:0907.5552](https://arxiv.org/abs/0907.5552)
- S. Ebadi et al., "Quantum phases of matter on a 256-atom programmable quantum simulator," [Nature 595, 227 (2021)](https://doi.org/10.1038/s41586-021-03582-4) — [arXiv:2012.12281](https://arxiv.org/abs/2012.12281)
- S. Ma et al., "Universal Gate Operations on Nuclear Spin Qubits in an Optical Tweezer Array of ¹⁷¹Yb Atoms," [Phys. Rev. X 12, 021028 (2022)](https://doi.org/10.1103/PhysRevX.12.021028) — [arXiv:2203.04340](https://arxiv.org/abs/2203.04340)
- D. Bluvstein et al., "Logical quantum processor based on reconfigurable atom arrays," [Nature 626, 58 (2024)](https://doi.org/10.1038/s41586-023-06927-3) — [arXiv:2312.03982](https://arxiv.org/abs/2312.03982)
- L. Pause et al., "Supercharged two-dimensional tweezer array with more than 1000 atomic qubits," [Optica 11, 222 (2024)](https://doi.org/10.1364/OPTICA.513551) — [arXiv:2310.09191](https://arxiv.org/abs/2310.09191)
- D. Rozanov et al., "Benchmarking Single-Qubit Gates on a Neutral Atom Quantum Processor," [arXiv:2509.06881](https://arxiv.org/abs/2509.06881) (2025)
- H. J. Manetsch et al., "A tweezer array with 6,100 highly coherent atomic qubits," [Nature (2025)](https://doi.org/10.1038/s41586-025-09641-4) — [arXiv:2403.12021](https://arxiv.org/abs/2403.12021)
- A. Senoo et al., "High-fidelity entanglement and coherent multi-qubit mapping in an atom array," [arXiv:2506.13632](https://arxiv.org/abs/2506.13632) (2025)
- R. Lin et al., "Sustaining high-fidelity quantum logic in neutral-atom circuits via mid-circuit operations," [arXiv:2603.01612](https://arxiv.org/abs/2603.01612) (2026)

### Coherence measurements
- G. Kleine Büning et al., "Extended Coherence Time on the Clock Transition of Optically Trapped Rubidium," [Phys. Rev. Lett. 106, 240801 (2011)](https://doi.org/10.1103/PhysRevLett.106.240801)

## Linked Papers

- [[jaksch-2000-rydberg-gate]]
- [[bluvstein-2024-logical-processor-reconfigurable]]
- [[ma-2022-nuclear-spin-atom]]
- [[pause-2024-supercharged-dimensional-tweezer]]
- [[ebadi-2021-256-atom-simulator]]
- [[isenhower-2010-rydberg-cnot]]
- [[kleine-buning-2011-clock-coherence]]
- [[wu-2022-erasure-neutral-atoms]]
- [[lin-2026-sustaining-high-fidelity-neutral-atom-circuits]]
- [[rozanov-2025-benchmarking-single-qubit-gates-neutral-atom]]
- [[saffman-2010-quantum-information-rydberg]]
- [[manetsch-2025-tweezer-array-6100-atoms]]
- [[senoo-2025-high-fidelity-entanglement-multiqubit-mapping]]
- [[sturm-2026-efficient-assembly-of-a]]
- [[ikari-2026-do-not-let-cnots]]
- [[liu-2026-architecture-and-compilation-co-design]]
- [[roschinski-2026-programmable-cavity-qed-with]]
- [[saffman-2026-neutral-atom-quantum-computing]]
- [[patil-2026-a-platform-aware-compilation-framework]]
- [[sharma-2026-loss-correcting-fault-tolerant-quantum-computing]]
- [[crookes-2026-programmable-all-to-all-entangling-gates]]
- [[lu-2026-a-parameter-free-reference-hamiltonian]]
- [[kuriyattil-2026-tuning-between-collective-dynamics]]
- [[wang-2026-correlation-sensitive-magic-state-distillation]]
- [[montleau-2026-interaction-aware-embedding-optimization-for]]

## Evergreen context

- [[rydberg-blockade-mechanism]] — the interaction primitive that sets neutral-atom gate range, parallelism, and a large fraction of the error budget
- [[erasure-error-vs-pauli-error]] — explains why atom loss plus mid-circuit detection is strategically important rather than just a nuisance
- [[quantum-hardware]] — the right umbrella note when comparing neutral atoms against superconducting, ion-trap, and photonic system stacks
- [[coherence-time-hierarchy]] — hyperfine clock-state storage versus Rydberg gate timescales is the standard frame for judging idle fidelity against gate speed
- [[threshold-theorem]] — the surface-code and logical-qubit results on atom arrays are claims about operating below threshold, not just about raw gate fidelity

## Related Entries

- [[rydberg-neutral-atom-qubit]] — Rydberg-specific encoding variant
- [[alkaline-earth-neutral-atom-clock-qubit]] — Clock-state variant with narrower optical transitions
- [[nuclear-spin-neutral-atom-qubit]] — Nuclear spin encoding in ¹⁷¹Yb
- [[surface-code-logical-qubit]] — Error correction demonstrated on neutral atom arrays
- [[erasure-qubit]] — Erasure-error conversion demonstrated in neutral atom systems via shelving to detectable loss channels
- [[trapped-ion-qubit]] — Closest competing atomic-physics platform; similar individual-atom control but electromagnetic trapping and Coulomb-mediated gates
