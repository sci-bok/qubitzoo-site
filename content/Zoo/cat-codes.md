---
title: Cat Qubit (Cat Codes)
entry_type: qubit
technology_family: Superconducting
status: demonstrated
keywords:
- cat qubit
- cat code
- bosonic code
- kerr nonlinearity
- dissipative stabilization
- two-photon driven
- bit-flip suppression
influence_score: 0.82
last_updated: '2026-12-31'
generated_by: scibok-curation
extracted_by: scibok
verified_by: scibok-manual-2026-03-21
figure_reviewed: false
figure_renderer: "nano-banana-2"
figure_model: "google/gemini-3.1-flash-image-preview"
figure_provenance: "Figures/cat-codes-figure.provenance.json"
---

## Figure

> [!warning] Figure withdrawn pending correction
> The parity plots do not show alternating even and odd photon numbers. The overlap plotted in the rate diagram is not itself a bit-flip rate.

## Description

A two-component cat qubit stores information in one oscillator. Two coherent states at opposite points in phase space have overlap $\langle-\alpha|\alpha\rangle=e^{-2|\alpha|^2}$. For nonzero $\alpha$, the normalized sums and differences have exactly even and odd photon parity:

$$
|C_\pm\rangle=\frac{|\alpha\rangle\pm|-\alpha\rangle}{\sqrt{2(1\pm e^{-2|\alpha|^2})}}.
$$

In the [computational convention used here](https://arxiv.org/pdf/1907.11729#page=2) and in [[kerr-cat-qubit]], these parity cats are the logical $X$ eigenstates. The orthogonal logical $Z$ eigenstates are

$$
|0_L\rangle=\frac{|C_+\rangle+|C_-\rangle}{\sqrt{2}}\simeq|\alpha\rangle,\qquad
|1_L\rangle=\frac{|C_+\rangle-|C_-\rangle}{\sqrt{2}}\simeq|-\alpha\rangle.
$$

The approximations hold for well-separated coherent states. Losing a photon swaps the parity cats up to normalization. Since $a|\pm\alpha\rangle=\pm\alpha|\pm\alpha\rangle$, the same event acts approximately as a **phase flip** in the computational basis. It stays inside the code space. Measuring parity alone would measure a logical observable, not diagnose loss without disturbing the unknown qubit.

## Hamiltonian

In the dissipative implementation, a pump converts two storage photons into one photon in a rapidly decaying buffer, and a coherent drive on the buffer sets the cat amplitude. In a resonant rotating frame the exchange term and the ideal reduced dynamics after eliminating the buffer are [distinct descriptions](https://arxiv.org/pdf/1907.11729#page=2):

$$
H_{\rm ex}/\hbar=g_2 a^{\dagger 2}b+g_2^* a^2 b^\dagger,\qquad
\dot\rho=\kappa_2\mathcal D[a^2-\alpha^2]\rho,
$$

where $a$ and $b$ annihilate storage and buffer photons, respectively, and $\mathcal D[L]\rho=L\rho L^\dagger-\{L^\dagger L,\rho\}/2$. Both coherent states are annihilated by the jump operator, so **every superposition** in their span is dark. This confinement does not undo single-photon loss. A driven Kerr oscillator instead provides Hamiltonian confinement.

## Motivation

Increasing the separation can suppress bit flips between the two lobes, but it also increases the photon loss rate. An outer code can then target the more frequent phase flips, provided the operations preserve this bias. The overlap alone is not a switching rate.

## Experimental Status

Lescanne et al. used a [flux-pumped asymmetrically threaded SQUID](https://arxiv.org/pdf/1907.11729#page=3) and a transmon probe. They prepared the logical zero state for the bit-flip measurement and opposite parity cats for the phase-decay measurement. The two experiments measured different observables. Second-scale lifetimes discussed for a longer-lived cavity were [projections](https://arxiv.org/pdf/1907.11729#page=5), not measurements on this device.

## Key Metrics

| Metric | Value | Notes | Fidelity reference |
|---|---|---|---|
| Bit-flip time | About 1 ms at $\lvert\alpha\rvert^2\gtrsim5$ | Population contrast decay. The initial factor of 4.2 per added photon held only to about 3.5 photons, before saturation. | [Lescanne et al., Fig. 3](https://arxiv.org/pdf/1907.11729#page=4) |
| Parity contrast decay rate | $2\lvert\alpha\rvert^2/T_{1,\mathrm{eff}}$ | Fitted $T_{1,\mathrm{eff}}=2.0$ µs is a scale parameter, not the cat coherence time. | [Lescanne et al., Fig. 4](https://arxiv.org/pdf/1907.11729#page=5) |
| Two-photon dissipation | $\kappa_2/(2\pi)=40$ kHz | Device-specific coefficient, not the bit-flip rate | [Lescanne et al., p. 4](https://arxiv.org/pdf/1907.11729#page=4) |

## References

### Two-photon stabilization theory
- M. Mirrahimi et al., "Dynamically protected cat-qubits: a new paradigm for universal quantum computation," [New J. Phys. 16, 045014 (2014)](https://doi.org/10.1088/1367-2630/16/4/045014) — [arXiv:1312.2017](https://arxiv.org/abs/1312.2017)

### Experimental demonstrations
- R. Lescanne et al., "Exponential suppression of bit-flips in a qubit encoded in an oscillator," [Nat. Phys. 16, 509 (2020)](https://doi.org/10.1038/s41567-020-0824-x) — [arXiv:1907.11729](https://arxiv.org/abs/1907.11729)

### Related theory
- J. Guillaud and M. Mirrahimi, "Repetition Cat Qubits for Fault-Tolerant Quantum Computation," [Phys. Rev. X 9, 041053 (2019)](https://doi.org/10.1103/PhysRevX.9.041053) — [arXiv:1904.09474](https://arxiv.org/abs/1904.09474)

## Linked Papers

- [[mirrahimi-2014-cat-codes]]
- [[gottesman-2001-gkp]]
- [[grimm-2020-kerr-cat]]
- [[guillaud-2019-repetition-cat-qubits]]
- [[lescanne-2020-bit-flip-suppression]]
- [[michael-2016-binomial-codes]]
- [[puri-2020-bias-preserving-gates]]
- [[ye-2026-bias-preserving-cat-cat-cnot-gate]]
- [[masuda-2026-engineered-two-photon-dissipative-confinement]]
- [[yurtseven-2026-bias-preserving-entanglement-of-kerr-cat]]
- [[kim-2026-performance-analysis-of-cat]]
- [[hazanov-2026-autonomous-cooling-of-kerr-cat]]

## Evergreen context

- [[bosonic-code-hierarchy]] — where cat codes sit relative to GKP and binomial encodings
- [[josephson-junction-as-nonlinear-element]] — the physical source of the Kerr and parametric nonlinearities that superconducting cat implementations engineer into a stabilized manifold
- [[noise-bias-and-asymmetric-error-channels]] — the central idea behind exponentially biased cat noise
- [[erasure-error-vs-pauli-error]] — useful contrast when comparing bosonic and heralded architectures

## Related Entries

- [[gkp-codes]] — alternative bosonic code with grid-state encoding
- [[kerr-cat-qubit]] — related cat qubit variant using Kerr nonlinearity
- [[circuit-qed]] — underlying hardware platform
- [[transmon]] — ancilla qubit used in cat qubit control
- [[binomial-codes]] — another bosonic code family
