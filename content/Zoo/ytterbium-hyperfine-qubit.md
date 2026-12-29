---
title: Ytterbium-171 Hyperfine Qubit
entry_type: qubit
technology_family: Trapped Ion
status: demonstrated
figure_reviewed: false
first_proposed_year: 2007
first_demonstrated_year: 2007
keywords:
- ytterbium
- Yb-171
- hyperfine qubit
- trapped ion
- clock states
- field insensitive
- microwave qubit
- Quantinuum
- IonQ
influence_score: 0.88
last_updated: '2026-12-29'
generated_by: scibok-curation
extracted_by: scibok
verified_by: scibok-manual-2026-03-21
figure_renderer: "nano-banana-2"
figure_model: "google/gemini-3.1-flash-image-preview"
figure_provenance: "Figures/ytterbium-hyperfine-qubit-figure.provenance.json"
---

## Figure

> [!warning] Figure withdrawn pending correction
> Plate has garbled coupling labels and unverified H2 and detection numbers.

## Description

The ytterbium-171 hyperfine qubit encodes quantum information in the two hyperfine clock states of the $^{171}\text{Yb}^+$ ion's $^2S_{1/2}$ ground-state manifold: $|0\rangle \equiv |F=0, m_F=0\rangle$ and $|1\rangle \equiv |F=1, m_F=0\rangle$, separated by 12.642812 GHz. At zero field the clock transition has no linear Zeeman shift. Around a nonzero bias field it retains first-order sensitivity to fluctuations about that bias.

The $^{171}\text{Yb}^+$ ion has nuclear spin $I=1/2$ and zero orbital angular momentum but nonzero electronic angular momentum in the ground state ($J=1/2$), yielding the simplest possible hyperfine structure: just four ground states. This simplicity, combined with convenient photoionization loading and state-dependent fluorescence detection on the $^2S_{1/2} \leftrightarrow {^2P_{1/2}}$ cycling transition at 369.5 nm, makes it the workhorse qubit for multiple trapped-ion quantum computing platforms including Quantinuum (H-series processors) and IonQ.

Two-qubit entangling gates are performed via the Coulomb-mediated motional bus using either Raman transitions (stimulated Raman with 355 nm pulsed laser) or microwave-driven schemes.

## Hamiltonian

The ground-state hyperfine Hamiltonian is:

$$H_{\text{hfs}} = A_{\text{hfs}} \, \mathbf{I} \cdot \mathbf{J}$$

where $A_{\text{hfs}}$ is the magnetic dipole hyperfine constant, $\mathbf{I}$ is the nuclear spin, and $\mathbf{J}$ is the electronic angular momentum. For $^{171}\text{Yb}^+$ with $I = J = 1/2$, this gives a splitting:

$$\Delta E_{\text{hfs}} = A_{\text{hfs}} = h \times 12.642812\,\text{GHz}$$

Near zero field, the leading magnetic correction is quadratic:

$$\omega_{01}(B) \simeq \omega_{01}(0) + \beta B^2$$

where $\beta / 2\pi \approx 310.8\,\text{Hz/G}^2$, with the field in gauss ([Olmschenk et al., p. 4](https://arxiv.org/pdf/0708.0657#page=4)). At finite bias the local slope is nonzero.

## Motivation

The clock states suppress magnetic sensitivity near zero field while allowing microwave control. The bias field and the refocusing sequence matter when comparing coherence times.

## Experimental Status

**First characterization — Olmschenk et al. (2007):**
- Demonstrated manipulation and detection of a trapped $\text{Yb}^+$ hyperfine qubit
- Characterized state preparation, single-qubit gates, and state-dependent fluorescence readout
- Established the $^{171}\text{Yb}^+$ system as a viable qubit platform

**Comparison with other ions:** [Ballance et al., p. 1](https://arxiv.org/pdf/1512.04600#page=1) used calcium-43. That result is not an ytterbium gate benchmark.

**Long coherence — Wang et al. (2021):**
- Single ion qubit with estimated coherence time exceeding one hour using dynamical decoupling sequences
- For four superposition states, the fitted contrast decay time was 5,487 ± 668 s from delays up to 16 min. This differs from the process-tomography estimate. [Wang et al., Fig. 3 and Eq. (1)](https://arxiv.org/pdf/2008.00251#page=3)

**System-level deployment — Quantinuum H2 (2024):**
- 56-qubit fully connected $^{171}\text{Yb}^+$ register
- System-level two-qubit gate fidelities of 99.8%
- Mid-circuit measurement and qubit reuse demonstrated, enabling real-time quantum error correction

## Key Metrics

| Metric | Value | Notes | Fidelity reference |
|--------|-------|-------|--------------------|
| Superposition decay (KDDxy) | 5,487 ± 668 s (fit) | Measured delays up to 960 s; exponential fit, not Hahn echo | [Wang et al., preprint Fig. 3](https://arxiv.org/pdf/2008.00251#page=3) |
| Two-ion parity coherence | 2.5(3) s | Gaussian 1/e decay of a Ramsey parity fringe with an echo pulse, not single-ion free induction | [Olmschenk et al., Fig. 8](https://arxiv.org/pdf/0708.0657#page=7) |
| Hyperfine splitting | 12.642812 GHz | Clock transition at zero field | [Olmschenk et al. 2007](https://doi.org/10.1103/PhysRevA.76.052314) |
| SPAM fidelity | 99.93% | Electron shelving detection | [Noek et al. 2013](https://doi.org/10.1364/OE.21.021449) |
| Operating temperature | ~4 K (trap) | Room-temperature vacuum; ions laser-cooled to ~mK | — |

## References

### Original characterization
- S. Olmschenk et al., "Manipulation and detection of a trapped Yb⁺ hyperfine qubit," [Phys. Rev. A 76, 052314 (2007)](https://doi.org/10.1103/PhysRevA.76.052314)

### High-fidelity gates
- C. J. Ballance et al., "High-Fidelity Quantum Logic Gates Using Trapped-Ion Hyperfine Qubits," [Phys. Rev. Lett. 117, 060504 (2016)](https://doi.org/10.1103/PhysRevLett.117.060504)
- J. P. Gaebler et al., "High-Fidelity Universal Gate Set for ⁹Be⁺ Ion Qubits," [Phys. Rev. Lett. 117, 060505 (2016)](https://doi.org/10.1103/PhysRevLett.117.060505)

### Coherence
- P. Wang et al., "Single ion qubit with estimated coherence time exceeding one hour," [Nat. Commun. 12, 233 (2021)](https://doi.org/10.1038/s41467-020-20330-w)

### SPAM
- R. Noek et al., "High speed, high fidelity detection of an atomic hyperfine qubit," [Opt. Express 21, 21449 (2013)](https://doi.org/10.1364/OE.21.021449)

## Linked Papers

- [[olmschenk-2007-yb171-qubit]]
- [[ballance-2016-ion-gate-fidelity]]
- [[gaebler-2016-ms-gate]]
- [[noek-2013-high-speed-detection]]
- [[sorensen-1999-ms-gate]]
- [[wang-2017-single-qubit-quantum-memory]]
- [[wang-2021-single-ion-qubit]]

## Evergreen context

- [[coherence-time-hierarchy]] — clock-state Yb$^+$ is the cleanest example of a qubit whose practical value comes from enormous $T_2/\tau_{\mathrm{gate}}$ separation, not raw gate speed
- [[motional-mode-coupling-in-ion-traps]] — Yb hyperfine qubits still rely on the shared phonon bus for entangling operations, whether Raman or microwave assisted
- [[divincenzo-criteria]] — helps explain why Yb$^+$ became the commercial workhorse: initialization, measurement, long coherence, and a mature entangling-gate stack all land in one species

## Related Entries

- [[trapped-ion-qubit]] — parent platform
- [[cirac-zoller-gate]] — foundational trapped-ion gate proposal
- [[molmer-sorenson-gate]] — dominant modern entangling gate for the Yb hyperfine stack
