---
title: Mølmer-Sørensen Gate
entry_type: gate
technology_family: Trapped Ion
status: demonstrated
figure_reviewed: false
first_proposed_year: 1999
first_demonstrated_year: 2000
keywords:
- molmer sorensen
- trapped ion
- entangling gate
- bichromatic drive
- XX gate
influence_score: 0.79
last_updated: '2027-01-01'
generated_by: scibok-curation
verified_by: scibok-manual-2026-03-21
figure_renderer: "nano-banana-2"
figure_model: "google/gemini-3.1-flash-image-preview"
figure_provenance: "Figures/molmer-sorenson-gate-figure.provenance.json"
---

## Figure

> [!warning] Figure withdrawn pending correction
> Panel (b) says the red sideband increases phonon number even though the final ket shows one fewer phonon. Panel (d) mixes two different interaction phases.

## Description

The **Mølmer-Sørensen (MS) gate** is a widely used entangling gate in trapped-ion quantum computing. It uses a bichromatic laser field — two tones placed symmetrically around the qubit carrier frequency, near the red and blue motional sidebands — to generate an effective spin-spin (XX) interaction between two or more ions sharing a common motional mode.

For a transition from the lower to the upper spin state, the red sideband removes a phonon and the blue sideband adds one. Together the tones exert a spin-dependent force. During the gate the mode can be displaced and entangled with the spins. It need not remain only virtually excited. [Gaebler et al., p. 3](https://arxiv.org/pdf/1604.00032#page=3)

## Hamiltonian

Take one harmonic mode of angular frequency $\nu$ and tones at $\omega_0\pm(\nu+\delta)$ about the carrier $\omega_0$. In the Lamb–Dicke and sideband rotating-wave approximations, choose phases so that

$$H_I(t)/\hbar = F(a e^{i\delta t}+a^\dagger e^{-i\delta t}),\qquad F=\sum_i g_i\sigma_\phi^{(i)}.$$

Here $a$ annihilates a phonon, $\sigma_\phi=X\cos\phi+Y\sin\phi$, and the real, signed force amplitudes $g_i$ include the mode participation and drive strength in angular-frequency units.

For a constant pulse, the displacement vanishes after one loop, $T=2\pi/|\delta|$. The commutator at two times is $2i\hbar^2 F^2\sin[\delta(t_1-t_2)]$, so the closed-loop propagator is

$$U(T)=\exp[-i(T/\delta)F^2].$$

For two ions the cross term gives an angle $2g_1g_2T/\delta$. Choosing this to be $\pi/4$ with $\phi=0$ gives, up to a global phase,

$$e^{-i\pi X_1X_2/4}|00\rangle=(|00\rangle-i|11\rangle)/\sqrt{2}.$$

## Motivation

Ideal loop closure removes the dependence on the initial motional state. Ground-state cooling is not a mathematical requirement of this model, but occupied levels must remain in the Lamb–Dicke regime and all relevant modes must close. Heating and frequency drift can spoil the gate. [Error budget, Table I](https://arxiv.org/pdf/1604.00032#page=4)

## Experimental Status

- **MS gate.** Gaebler et al. drove the axial stretch mode of two $^9\mathrm{Be}^+$ ions. At about 30 μs their best maximum-likelihood Bell-state fidelity was $0.9992(4)$. They used the infidelity, $8(4)\times10^{-4}$, to estimate the MS gate error. They retained the microwave transfer error and did not use two-qubit randomized benchmarking. [Preprint, p. 3](https://arxiv.org/pdf/1604.00032#page=3); [analysis, p. 4](https://arxiv.org/pdf/1604.00032#page=4) The experiment used sideband cooling. [Preparation, p. 3](https://arxiv.org/pdf/1604.00032#page=3)
- **A different native interaction.** Ballance et al. used a $\sigma_z\otimes\sigma_z$ phase gate in $^{43}\mathrm{Ca}^+$. At 100 μs they inferred a gate error of $1.1(7)\times10^{-3}$ by subtracting the spin-echo contribution from the Bell-state error after correcting for state preparation and measurement. [Gate, p. 1](https://arxiv.org/pdf/1512.04600#page=1); [analysis, p. 3](https://arxiv.org/pdf/1512.04600#page=3)

## Key Metrics

| Metric | Value | Notes | Fidelity reference |
|--------|-------|-------|--------------------|
| MS gate error estimate | $8(4)\times10^{-4}$ | Beryllium-9, best Bell-state result at about 30 μs | [Gaebler et al., preprint p. 4](https://arxiv.org/pdf/1604.00032#page=4) |
| Mean stretch-mode occupation | $\simeq0.006$ | After sideband cooling, not a cooling threshold | [Gaebler et al., p. 3](https://arxiv.org/pdf/1604.00032#page=3) |

## References

### Original proposals
- K. Mølmer and A. Sørensen, "Multiparticle Entanglement of Hot Trapped Ions," [Phys. Rev. Lett. 82, 1835 (1999)](https://doi.org/10.1103/PhysRevLett.82.1835)
- A. Sørensen and K. Mølmer, "Quantum Computation with Ions in Thermal Motion," [Phys. Rev. Lett. 82, 1971 (1999)](https://doi.org/10.1103/PhysRevLett.82.1971)

### Experimental demonstrations
- C. A. Sackett et al., "Experimental entanglement of four particles," [Nature 404, 256 (2000)](https://doi.org/10.1038/35005011)
- J. Benhelm et al., "Towards fault-tolerant quantum computing with trapped ions," [Nature Phys. 4, 463 (2008)](https://doi.org/10.1038/nphys961)
- C. J. Ballance et al., "High-Fidelity Quantum Logic Gates Using Trapped-Ion Hyperfine Qubits," [Phys. Rev. Lett. 117, 060504 (2016)](https://doi.org/10.1103/PhysRevLett.117.060504)

## Linked Papers

- [[sorensen-1999-ms-gate]]
- [[ballance-2016-ion-gate-fidelity]]
- [[benhelm-2008-fault-tolerant-computing]]
- [[gaebler-2016-ms-gate]]
- [[mlmer-1999-multiparticle-entanglement-hot]]
- [[sackett-2000-experimental-entanglement-four]]

## Evergreen context

- [[motional-mode-coupling-in-ion-traps]] — the bichromatic red/blue-sideband picture behind the closed-loop spin interaction
- [[threshold-theorem]] — A state fidelity alone cannot establish fault tolerance.
- [[divincenzo-criteria]] — the MS gate is the practical answer to the universal two-qubit-control criterion in modern ion-trap stacks

## Related Entries

- [[trapped-ion-qubit]] — qubit platform where the MS gate is standard
- [[cirac-zoller-gate]] — earlier trapped-ion entangling gate requiring ground-state cooling
