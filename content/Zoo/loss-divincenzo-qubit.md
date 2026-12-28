---
title: Single-Spin Quantum Dot (Loss-DiVincenzo) Qubit
entry_type: qubit
technology_family: Semiconducting
status: demonstrated
figure_reviewed: false
first_proposed_year: 1998
first_demonstrated_year: 2004
keywords:
- spin qubit
- quantum dot
- silicon
- loss divincenzo
- exchange coupling
- edsr
- si/sige
influence_score: 0.80
last_updated: '2026-12-28'
generated_by: scibok-curation
extracted_by: scibok
verified_by: scibok-manual-2026-03-21
figure_renderer: "nano-banana-2"
figure_model: "google/gemini-3.1-flash-image-preview"
figure_provenance: "Figures/loss-divincenzo-qubit-figure.provenance.json"
---

## Figure

> [!warning] Figure withdrawn pending correction
> Panel b mislabels the lower state: for positive g and field along +z it is spin-down. The 28 ms result is CPMG, not echo with a single pulse. The quoted √SWAP and readout ranges are not supported by Noiri.

## Description

The Loss-DiVincenzo qubit encodes quantum information in the spin-1/2 of a single excess electron ($|\!\uparrow\rangle$, $|\!\downarrow\rangle$) trapped in a gate-defined quantum dot in a semiconductor heterostructure, typically Si/SiGe or Si-MOS. Proposed by Loss and DiVincenzo (1998), it is arguably the simplest physical realization of a qubit: a single electron spin in a magnetic field.

Enriching silicon in spin-zero ²⁸Si reduces hyperfine fluctuations from residual ²⁹Si. Electrical noise can still dephase a spin through a field gradient or spin–orbit coupling. Coherence depends on the pulse sequence, not just on the material.

For **electric-dipole spin resonance** (EDSR), a gate voltage drives electron motion in a transverse magnetic-field gradient or couples to spin via spin–orbit interaction. Exchange between dots can generate a $\sqrt{\mathrm{SWAP}}$ entangler. In a large Zeeman gradient, exchange instead separates the conditional resonance frequencies, enabling selective spin rotations.

The extremely small qubit footprint (~50–100 nm pitch) and compatibility with CMOS fabrication technology make spin qubits a leading candidate for large-scale quantum computing.

## Hamiltonian

The single-spin Zeeman Hamiltonian in an external magnetic field $B_0$:

$$H_Z = g\mu_B B_0 S_z = \frac{\hbar\omega_Z}{2}\sigma_z$$

Here $\mathbf S=\boldsymbol\sigma/2$ is dimensionless. For $g\simeq2$, the transition frequency is $f_Z=\omega_Z/(2\pi)=g\mu_B B_0/h$, approximately 14–42 GHz at 0.5–1.5 T.

The two-qubit exchange Hamiltonian when the tunnel barrier between adjacent dots is lowered:

$$H_\text{ex}(t) = J(t)\,\vec{S}_1 \cdot \vec{S}_2$$

In the symmetric, half-filled, single-orbital Hubbard dimer with $|t_0|\ll U$, virtual double occupation gives $J\simeq4|t_0|^2/U$ to leading order. Here $t_0$ is the tunnel matrix element and $U$ the on-site repulsion. With negligible differential Zeeman energy during the pulse, $\int J(t)\,dt/\hbar=\pi/2$ gives $\sqrt{\mathrm{SWAP}}$ up to common precession and global phase.

## Motivation

The same electrostatic gates that define the dots tune exchange. This allows compact nearest-neighbor gates, but makes their phase sensitive to charge fluctuations and device variability.

## Experimental Status

**Single-shot spin readout — Elzerman et al. (2004):**
- First single-shot readout of an individual electron spin in a quantum dot using spin-to-charge conversion.

**High-fidelity single-qubit gates — Yoneda et al. (2018):**
- Demonstrated 99.9% single-qubit gate fidelity in a Si/SiGe quantum dot with charge-noise-limited coherence.

**Universal gate set in silicon — Noiri et al. (2022):**
- Energy-selective tunneling to adjacent reservoirs initialized and read out each spin in turn. Control took place near the charge-symmetry point with one electron in each dot.
- Each single-qubit primitive combined two conditional rotations. Randomized benchmarking gave 99.84% fidelity for each qubit. A selective conditional rotation with a phase correction implemented a 103 ns CNOT. Interleaved randomized benchmarking gave 99.51 ± 0.02% for that gate, distinct from the 98.67% average two-qubit Clifford fidelity. [Figs. 1–2 and results, pp. 2–4](https://arxiv.org/pdf/2108.02626#page=4)

**Long coherence in $^{28}\text{Si}$ — Veldhorst et al. (2014):**
- In an enriched silicon MOS dot, Ramsey, Hahn and 500-pulse CPMG gave 120 μs, 1.2 ms and 28 ms, respectively (Fig. 3).
- In a separate Si/SiGe device, Kawakami et al. measured about 40 μs under Hahn echo.

## Key Metrics

| Metric | Value | Notes | Fidelity reference |
|--------|-------|-------|--------------------|
| $T_1$ | 0.85 ± 0.11 ms | GaAs/AlGaAs dot at 8 T; not a silicon benchmark | [Elzerman et al. 2004](https://doi.org/10.1038/nature02693) |
| T₂ (Hahn echo) | 1.2 ms | Enriched Si MOS; one refocusing pulse | [Veldhorst et al. 2014](https://doi.org/10.1038/nnano.2014.216) |
| T₂ (CPMG) | 28 ms | Same device; 500 refocusing pulses | [Veldhorst et al. 2014](https://doi.org/10.1038/nnano.2014.216) |
| 1Q gate fidelity | >99.9% | Electrically driven electron spin in Si/SiGe | [Yoneda et al. 2018](https://doi.org/10.1038/s41565-017-0014-x) |
| 2Q gate fidelity | 99.51 ± 0.02% | 103 ns CNOT in Si/SiGe; interleaved randomized benchmarking | [Noiri et al. 2022](https://doi.org/10.1038/s41586-021-04182-y) |
| Gate time (2Q) | 103 ns | CNOT, not an exchange-only pulse | [Noiri et al. 2022](https://doi.org/10.1038/s41586-021-04182-y) |
| Qubit footprint | ~50–100 nm pitch | Very small; CMOS-compatible | — |
| Operating temperature | 20 mK–1 K | Silicon: some operation at >1 K | — |
| Connectivity | Nearest-neighbor (1D/2D) | Exchange range ~100 nm | — |

## References

### Original proposal
- D. Loss and D. P. DiVincenzo, "Quantum computation with quantum dots," [Phys. Rev. A 57, 120 (1998)](https://doi.org/10.1103/PhysRevA.57.120) — [arXiv:cond-mat/9701055](https://arxiv.org/abs/cond-mat/9701055)

### Experimental demonstrations
- J. M. Elzerman et al., "Single-shot read-out of an individual electron spin in a quantum dot," [Nature 430, 431 (2004)](https://doi.org/10.1038/nature02693)
- J. Yoneda et al., "A quantum-dot spin qubit with coherence limited by charge noise and fidelity higher than 99.9%," [Nat. Nanotechnol. 13, 102 (2018)](https://doi.org/10.1038/s41565-017-0014-x)
- A. Noiri et al., "Fast universal quantum gate above the fault-tolerance threshold in silicon," [Nature 601, 338 (2022)](https://doi.org/10.1038/s41586-021-04182-y)

### Coherence characterization
- M. Veldhorst et al., “An addressable quantum dot qubit with fault-tolerant control-fidelity,” [Veldhorst et al. 2014](https://doi.org/10.1038/nnano.2014.216) — [Fig. 3](https://arxiv.org/pdf/1407.1950)
- E. Kawakami et al., "Electrical control of a long-lived spin qubit in a Si/SiGe quantum dot," [Nat. Nanotechnol. 9, 666 (2014)](https://doi.org/10.1038/nnano.2014.153)

## Linked Papers

- [[veldhorst-2014-silicon-coherence]]
- [[noiri-2022-silicon-1q-fidelity]]
- [[loss-divincenzo-1998-quantum-dots]]
- [[divincenzo-2000-physical-implementation]]
- [[elzerman-2004-single-shot-read]]
- [[golovach-2006-electric-dipole-induced-spin-resonance]]
- [[kawakami-2014-electrical-control-long]]
- [[nowack-2007-coherent-control-electric-fields]]
- [[reed-2016-reduced-sensitivity-charge-noise]]
- [[yoneda-2018-dot-spin-qubit]]

## Evergreen context

- [[exchange-interaction-in-quantum-dots]] — the original two-spin control primitive in the proposal, including how tunnel-gate tuning actually creates $J$
- [[heisenberg-exchange-in-quantum-dots]] — the Hamiltonian-level view of why a calibrated exchange pulse becomes a partial-SWAP entangler inside the two-spin manifold
- [[sqrt-swap-as-universal-gate]] — the native entangling gate of the Loss-DiVincenzo architecture
- [[decoherence-free-subspace]] — the key conceptual bridge from single-spin encoding to the encoded subspaces used by the exchange-only and singlet-triplet descendants; DFS explains why multi-spin encoding can passively reject uniform-field noise

## Related Entries

- [[singlet-triplet-qubit]] — two-spin encoding, no local fields needed for universal control
- [[exchange-only-qubit]] — three-spin encoding, exchange-only control
- [[aeon-qubit]] — always-on exchange variant
- [[semiconductor-charge-qubit]] — charge-based encoding (shorter coherence)
- [[kane-qubit]] — donor spin in silicon, similar physics with different confinement
- [[silicon-spin-qubit]] — broader family of silicon-based spin qubits
