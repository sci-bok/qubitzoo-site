---
title: Heavy Fluxonium Qubit
entry_type: qubit
technology_family: Superconducting
status: demonstrated
first_proposed_year: 2018
first_demonstrated_year: 2018
keywords:
- heavy fluxonium
- superinductance
- disjoint support
- protected qubit
- superconducting
influence_score: 0.80
last_updated: '2027-01-01'
generated_by: scibok-curation
verified_by: scibok-deep-audit-2026-12-27
figure_reviewed: false
figure_renderer: "nano-banana-2"
figure_model: "google/gemini-3.1-flash-image-preview"
figure_provenance: "Figures/heavy-fluxonium-qubit-figure.provenance.json"
---

## Figure

> [!warning] Figure withdrawn pending correction
> Panel (b) implies that small overlap suppresses bit flips generally at half flux. Protection depends on which operator couples the qubit to noise. Panel (d) does not distinguish bare relaxation from decay during control.

## Description

Heavy fluxonium is the large-capacitance, low-$E_C$ regime of fluxonium. Lowering $E_C$ increases the effective phase-particle mass and concentrates the persistent-current basis states $|L\rangle$ and $|R\rangle$ in different wells, making their overlap and many local-noise transition matrix elements exponentially small.

At the half-flux sweet spot, the stationary energy eigenstates are not individually localized: they are approximately the symmetric and antisymmetric combinations $(|L\rangle\pm|R\rangle)/\sqrt{2}$. Symmetry makes the transition frequency stationary to first order in flux. This removes the linear sensitivity to slow flux drift, not all transitions induced by noise. In particular, dielectric loss, thermal population, residual flux noise, and control/readout back-action remain relevant.

## Hamiltonian

Heavy fluxonium uses the ordinary fluxonium Hamiltonian,

$$H = 4E_C\hat n^2 - E_J\cos\hat\varphi + \frac{E_L}{2}(\hat\varphi-\varphi_\mathrm{ext})^2,\qquad \varphi_\mathrm{ext}=2\pi\Phi_\mathrm{ext}/\Phi_0,$$

with $[\hat\varphi,\hat n]=i$, $E_C=e^2/(2C)$, and $E_L=(\Phi_0/2\pi)^2/L$. In the phase-particle analogy, the kinetic term $4E_C\hat n^2$ gives an effective mass proportional to $1/E_C$, so the added shunt capacitance makes the circuit "heavy."

At $\varphi_\mathrm{ext}=\pi$, the potential is symmetric and the two lowest eigenstates are approximately

$$|0\rangle\simeq\frac{|L\rangle+|R\rangle}{\sqrt2},\qquad |1\rangle\simeq\frac{|L\rangle-|R\rangle}{\sqrt2}.$$

For the displayed Hamiltonian, $[H,\hat\varphi]=-8iE_C\hat n$, so $|\langle0|\hat n|1\rangle|=(\hbar\omega_{01}/8E_C)|\langle0|\hat\varphi|1\rangle|$. A small tunnel splitting can suppress the charge matrix element even when the phase matrix element is large: the latter approaches half the separation of the well centers in the localized-state approximation. Flux detuning localizes the eigenstates once the well bias dominates tunneling, at the cost of first-order flux sensitivity. [Half-flux regime](https://arxiv.org/pdf/2609.26880#page=2); [localized fluxon regime](https://arxiv.org/pdf/1705.07873#page=2)

## Motivation

Heavy fluxonium targets hardware-level suppression of bit-flip errors without giving up the multilevel structure needed for control and dispersive readout. A small charge matrix element makes resonant electric driving slow at fixed drive strength, so useful implementations exploit higher plasmon-like levels, fast flux pulses, or parametrically activated interactions. The architecture is therefore a practical bridge between conventional fluxonium and more strongly protected circuits such as 0-π.

## Experimental Status

**Selection-rule protection — Lin et al. (2018):**
- The split-junction device used a coil to tune through an avoided crossing between an interwell fluxon transition and an intrawell plasmon transition. On the fluxon side the transition dipole fell, but higher levels still contributed to the dispersive readout. [Fig. 1](https://arxiv.org/pdf/1705.07873#page=2); [Fig. 3](https://arxiv.org/pdf/1705.07873#page=4)
- The authors report $T_1>2\,\mathrm{ms}$ near 3.5 GHz. In the simultaneous relaxation and echo experiment they quote $T_1>1.5\,\mathrm{ms}$ and $T_{2,\mathrm{echo}}\approx2\,\mu\mathrm{s}$. They attribute the short echo time tentatively to first-order flux noise in both loops. [Benchmark, p. 1](https://arxiv.org/pdf/1705.07873#page=1); [time traces, p. 4](https://arxiv.org/pdf/1705.07873#page=4)

**High-coherence fluxonium — Nguyen et al. (2019):**
- Reported $T_2>100\,\mu\mathrm{s}$ reproducibly and above $300\,\mu\mathrm{s}$ in one device at the half-flux sweet spot.
- Showed that a superinductance containing more than 100 array junctions need not prevent high coherence.

**Fast control of a 14 MHz heavy fluxonium — Zhang et al. (2021):**
- Used nonadiabatic fast-flux control and higher levels for initialization and readout despite the suppressed computational-transition dipole.
- Demonstrated 20–60 ns single-qubit gates with 99.8% average fidelity on a device with $T_1,T_{2e}\sim300\,\mu\mathrm{s}$.

**Millisecond coherence — Somoroff et al. (2023):**
- Measured uncorrected Ramsey coherence $T_2^*=1.48\pm0.13\,\mathrm{ms}$.
- Benchmarked average physical-gate fidelity at $99.991(1)\%$.

**Planar bosonic error correction — Jha et al. (2026, preprint):**
- At half flux, the controller’s time-averaged relaxation time was $451\pm70\,\mu\mathrm{s}$. [Device, p. 2](https://arxiv.org/pdf/2609.26880#page=2) [Table S2](https://arxiv.org/pdf/2609.26880#page=13)
- Repeated pairs of echoed conditional displacements at the largest displacement used for correction gave a much shorter population-contrast decay time of $52.5\pm3.6\,\mu\mathrm{s}$. Excitation and leakage can also reduce this contrast, so the fit does not isolate relaxation. [Fig. S12(c)](https://arxiv.org/pdf/2609.26880#page=34); [interpretation, p. 35](https://arxiv.org/pdf/2609.26880#page=35)
- Measurement-free correction stabilized finite-energy GKP states in an on-chip spiral resonator. [Protocol](https://arxiv.org/pdf/2609.26880#page=5) The logical lifetime increased from $35.3\pm0.9$ to $56.2\pm1.0\,\mu\mathrm{s}$ with correction, a factor of $1.59\pm0.05$. The authors averaged the three Pauli **decay rates** and inverted the result. [Table S4](https://arxiv.org/pdf/2609.26880#page=33) Both the Fock qubit and the fluxonium controller lived longer on this measure, so the experiment did not reach break-even. [Comparison, p. 6](https://arxiv.org/pdf/2609.26880#page=6)

## Key Metrics

| Metric | Value | Notes | Fidelity reference |
|--------|-------|-------|--------------------|
| Protected-transition $T_1$ | $>2\,\mathrm{ms}$ | Near 3.5 GHz in a tunable split-junction device, not a half-flux coherence time | [Lin et al., p. 1](https://arxiv.org/pdf/1705.07873#page=1) |
| Ramsey coherence $T_2^*$ | $1.48\pm0.13\,\mathrm{ms}$ | Uncorrected half-flux coherence | [Somoroff et al. 2023](https://doi.org/10.1103/PhysRevLett.130.267001) |
| 1Q physical-gate fidelity | $99.991(1)\%$ | Average gate fidelity | [Somoroff et al. 2023](https://doi.org/10.1103/PhysRevLett.130.267001) |
| Fast-flux 1Q gates | $99.8\%$ in 20–60 ns | 14 MHz heavy fluxonium; nonadiabatic Landau-Zener control | [Zhang et al. 2021](https://doi.org/10.1103/PhysRevX.11.011010) |
| Bare controller $T_1$ | $451\pm70\,\mu\mathrm{s}$ | Time average at half flux | [Jha et al., Table S2](https://arxiv.org/pdf/2609.26880#page=13) |
| Controller contrast decay during displacements | $52.5\pm3.6\,\mu\mathrm{s}$ | Exponential fit under repeated displacement pairs, not bare relaxation | [Jha et al., Fig. S12](https://arxiv.org/pdf/2609.26880#page=34) |
| Planar GKP corrected/uncorrected lifetime ratio | $1.59\pm0.05$ | Inverse mean decay rate, below break-even | [Jha et al., Table S4](https://arxiv.org/pdf/2609.26880#page=33) |

## References

### Selection-rule protection
- Y.-H. Lin et al., "Demonstration of Protection of a Superconducting Qubit from Energy Decay," [Phys. Rev. Lett. 120, 150503 (2018)](https://doi.org/10.1103/PhysRevLett.120.150503) — [arXiv:1705.07873](https://arxiv.org/abs/1705.07873)

### Experimental demonstrations
- L. B. Nguyen et al., "High-Coherence Fluxonium Qubit," [Phys. Rev. X 9, 041041 (2019)](https://doi.org/10.1103/PhysRevX.9.041041) — [arXiv:1810.11006](https://arxiv.org/abs/1810.11006)
- H. Zhang et al., "Universal Fast-Flux Control of a Coherent, Low-Frequency Qubit," [Phys. Rev. X 11, 011010 (2021)](https://doi.org/10.1103/PhysRevX.11.011010) — [arXiv:2002.10653](https://arxiv.org/abs/2002.10653)
- A. Somoroff et al., "Millisecond Coherence in a Superconducting Qubit," [Phys. Rev. Lett. 130, 267001 (2023)](https://doi.org/10.1103/PhysRevLett.130.267001) — [arXiv:2103.08578](https://arxiv.org/abs/2103.08578)
- S. R. Jha et al., "Bosonic Error Correction with Fluxonium," [arXiv:2609.26880 (2026)](https://arxiv.org/abs/2609.26880)

## Linked Papers

- [[lin-2018-heavy-fluxonium]]
- [[nguyen-2019-high-coherence-fluxonium]]
- [[zhang-2021-universal-fast-flux-control]]
- [[somoroff-2023-millisecond-coherence-superconducting]]
- [[jha-2026-bosonic-error-correction-fluxonium]]

## Evergreen context

- [[charge-noise-in-superconducting-qubits]] — heavy fluxonium inherits fluxonium's basic win of suppressing CPB-style charge dispersion before it layers on stronger matrix-element protection.
- [[charge-noise-sweet-spot]] — heavy fluxonium gets its best coherence only at carefully chosen flux-protected operating points on top of that baseline charge insensitivity.
- [[coherence-time-hierarchy]] — the millisecond-scale $T_1$ and $T_2$ claims are only meaningful in the sweet-spot versus off-sweet-spot context
- [[noise-bias-and-asymmetric-error-channels]] — the balance of relaxation and dephasing depends on the bias point and noise coupling

## Related Entries

- [[fluxonium]] — parent qubit type
- [[0-pi-qubit]] — related protected superconducting design
- [[gkp-codes]] — 2026 planar bosonic-QEC demonstration used heavy fluxonium as the control qubit
- [[bosonic-qubit]] — oscillator encodings that can benefit from a long-lived nonlinear controller
- [[transmon]] — conventional superconducting qubit for comparison
