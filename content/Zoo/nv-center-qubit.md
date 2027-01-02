---
title: Nitrogen-Vacancy (NV) Center Qubit
entry_type: qubit
technology_family: Color Center
moc_facets: [Spin-Photon]
status: demonstrated
keywords:
- nv center
- nitrogen vacancy
- diamond
- solid state
- spin qubit
- room temperature
- optically detected magnetic resonance
influence_score: 0.78
last_updated: '2027-01-02'
generated_by: scibok-curation
extracted_by: scibok
verified_by: scibok-manual-2026-03-21
figure_reviewed: false
figure_renderer: "nano-banana-2"
figure_model: "google/gemini-3.1-flash-image-preview"
figure_provenance: "Figures/nv-center-qubit-figure.provenance.json"
---

## Figure

> [!warning] Figure withdrawn pending correction
> Panel (b) places the ground-state splitting across an optical gap. Panel (c) puts the +1 and −1 spin projections below the zero projection in the weak-field regime.

## Description

A substitutional nitrogen atom next to a vacancy in diamond forms an NV center. The negatively charged defect has a spin-1 electronic ground state. Two of its three spin projections can encode a qubit. Optical pumping preferentially prepares $m_s=0$ because the probability of passing through a metastable singlet depends on the spin. This also produces fluorescence contrast. Microwave pulses drive coherent rotations, including at room temperature. [Rathi et al., p. 2](https://arxiv.org/pdf/2608.04489#page=2); [Fig. 2 and Eq. (1)](https://arxiv.org/pdf/2608.04489#page=3)

## Hamiltonian

For an axial field, neglecting strain, electric fields and nuclear couplings, the ground-state Hamiltonian in frequency units is

$$H/h=D S_z^2+\gamma_e B_z S_z,\qquad \gamma_e=g_e\mu_B/h>0.$$

Here $S_z$ is dimensionless. At zero field $m_s=\pm1$ are degenerate above $m_s=0$. For $0<\gamma_e B_z<D$, the transition from $0$ to $-1$ has frequency $D-\gamma_e B_z$, while the $+1$ branch moves up to $D+\gamma_e B_z$. With a linearly polarized transverse drive, resolving the two frequencies helps avoid exciting the third level. [Rathi et al., p. 3](https://arxiv.org/pdf/2608.04489#page=3)

## Experimental Status

**Heralded Bell test at 4 K.** The two diamond chips were 1,280 m apart (about 1.3 km). The total optical fiber path was 1.7 km. The experiment used the $m_s=0,-1$ pair, not a room-temperature optical link. [Hensen et al., p. 3](https://arxiv.org/pdf/1508.05949#page=3); [Fiber path, p. 5](https://arxiv.org/pdf/1508.05949#page=5)

Hensen et al. entangled each spin with the emission time of a photon. The photons met at a beam splitter at station C. One early and one late detection in different output ports heralded entanglement of the two spins. Success was **probabilistic**, about $6.4\times10^{-9}$ per attempt. [Protocol, p. 3](https://arxiv.org/pdf/1508.05949#page=3); [Probability, p. 5](https://arxiv.org/pdf/1508.05949#page=5)

The stations independently selected microwave rotations for local measurements. Under resonant excitation, $m_s=0$ was bright and $m_s=-1$ dark. At least one count gave the bright outcome. The central coincidence identified valid trials, not which local measurement basis to use. [Local control, p. 3](https://arxiv.org/pdf/1508.05949#page=3); [Space-time diagram, Fig. 2](https://arxiv.org/pdf/1508.05949#page=4)

With a 3.7 μs window, the combined initialization and single-shot readout fidelities were (97.1 ± 0.2)% at A and (96.3 ± 0.3)% at B. These are local measurements, not the fidelity of the remote pair. [Fig. 2 and text](https://arxiv.org/pdf/1508.05949#page=4)

## Key Metrics

| Metric | Value | Notes | Fidelity reference |
|--------|-------|-------|--------------------|
| Zero-field splitting | ≈2.87 GHz | Ground triplet, not an optical transition | [Rathi et al., p. 3](https://arxiv.org/pdf/2608.04489#page=3) |
| Heralding probability | About $6.4\times10^{-9}$ | Per entanglement attempt | [Hensen et al., p. 5](https://arxiv.org/pdf/1508.05949#page=5) |
| Bell trials | 245 in 220 hours | Trials selected by the herald, not total attempts | [Hensen et al., p. 6](https://arxiv.org/pdf/1508.05949#page=6) |
| CHSH parameter | $2.42\pm0.20$ | Local bound 2; uncertainty from the conventional analysis | [Hensen et al., p. 1](https://arxiv.org/pdf/1508.05949#page=1); [analysis, p. 6](https://arxiv.org/pdf/1508.05949#page=6) |

## References

- B. Hensen et al., [Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres](https://doi.org/10.1038/nature15759), Nature (2015).
- A. Rathi et al., [Engineering nanodiamonds for quantum sensing: material constraints at the nanoscale](https://arxiv.org/pdf/2608.04489#page=1), review preprint (2026).

## Linked Papers

- [[hensen-2015-loophole-free-bell]]
- [[rathi-2026-engineering-nanodiamonds-for-quantum]]

## Evergreen context

- [[divincenzo-criteria]] — compare local preparation and readout with remote entanglement generation.
- [[coherence-time-hierarchy]] — distinguish coherence of the electron spin from storage in nearby nuclei.
- [[spin-photon-interfaces-separate-emission-collection-and-wavelength-matching]] — separates the mature local register from NV's harder optical task: routing a weak zero-phonon channel into a useful network photon.

## Related Entries

- [[t-center-qubit]] — another color center qubit platform (silicon)
- [[siv-color-center-qubit]] — SiV color center, alternative diamond defect
- [[loss-divincenzo-qubit]] — foundational spin qubit proposal
