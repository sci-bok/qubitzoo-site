---
title: FerBo Qubit
entry_type: qubit
technology_family: Super-Semi
status: proposed
figure_reviewed: false
first_proposed_year: 2026
keywords:
- ferbo
- superconducting
- andreev
- fluxonium
- noise protection
- fermion-boson hybridization
- weak link
- nanowire
- hardware-level protection
influence_score: 0.55
last_updated: '2026-12-28'
generated_by: scibok-curation
verified_by: scibok-manual-2026-04-02
figure_renderer: "nano-banana-2"
figure_model: "google/gemini-3.1-flash-image-preview"
figure_provenance: "Figures/ferbo-qubit-figure.provenance.json"
---

## Figure

> [!warning] Figure withdrawn pending correction
> Panel c conflates a relative reduction with an absolute matrix element and labels transmission as external phase.

## Description

The **FerBo qubit** is a superconducting quantum circuit proposed by Caceres et al. (2026) at CEA-Saclay (Quantronics group) and UAM Madrid. Its name derives from **fermion-boson hybridization** — the central mechanism by which it achieves simultaneous protection against both relaxation and dephasing. The circuit consists of a parallel arrangement of a large inductance $L$, a small capacitor $C$, and a highly transmissive Josephson **weak link** (such as a semiconducting nanowire). Structurally, it resembles a **light fluxonium** ($E_L \ll E_J, E_C$), but with the conventional tunnel junction replaced by a weak link hosting **Andreev bound states**, introducing a fermionic degree of freedom that hybridizes with the bosonic LC mode.

The key physical insight is that the qubit's computational states acquire **disjoint support** in the internal Andreev degree of freedom: the ground state $|0\rangle$ resides predominantly in the $|-\rangle$ Andreev manifold while the excited state $|1\rangle$ resides in the $|+\rangle$ manifold. This separation in Andreev space strongly suppresses matrix elements of bosonic operators — the charge relaxation susceptibility $|\langle 0|\hat{n}|1\rangle|^2$ drops by approximately four orders of magnitude at the operating point $\varphi_{\text{ext}} = 0$. Simultaneously, as in light fluxonium, the wavefunctions delocalize across multiple wells in phase space, exponentially suppressing flux dispersion with increasing impedance $Z$. These two protection mechanisms — one fermionic, one bosonic — can coexist in the model.

The **protected regime** is reached when $Z/R_Q \gg 1$ (high impedance) and $\epsilon_r/E_C \ll 1$ (high transmission through the weak link), with a sharp boundary at $Z/R_Q \approx 2E_C/(\pi\epsilon_r)$. The qubit operates at a **zero external flux sweet spot** ($\varphi_{\text{ext}} = 0$), where both computational states have approximately the same parity under phase inversion, providing additional selection-rule protection against relaxation. This is notably different from heavy fluxonium, which operates near $\varphi_{\text{ext}} = \pi$.

FerBo combines a single bosonic mode with an internal Andreev degree of freedom. The authors propose a nanowire weak link and a superinductance. The design must also suppress leakage to the second excited state and control weak-link noise; these calculations are not a measured coherence lifetime. [Discussion](https://arxiv.org/pdf/2604.01145#page=5)

## Hamiltonian

The full Hamiltonian of the FerBo qubit is:

$$\hat{H} = 4E_C\hat{n}^2 + \frac{1}{2}E_L\hat{\varphi}^2 + H_{\rm WL}(\hat{\varphi} - \varphi_{\text{ext}})$$

The first term is the charging energy with $E_C = e^2/(2C)$, where $\hat{n}$ is the number of Cooper pairs on the island. The second term is the inductive energy from the superinductance, with $E_L = (\Phi_0/2\pi)^2/L$. The third term encodes the Andreev physics of the weak link.

In the **atomic limit** (weak link treated as a quantum dot with Andreev bound states), the weak link Hamiltonian acting on the even-parity Andreev subspace is:

$$H_{\rm WL}(\hat{\varphi}) = \Gamma\cos(\hat{\varphi}/2)\,\hat{\sigma}_x - \delta\Gamma\sin(\hat{\varphi}/2)\,\hat{\sigma}_y + \epsilon_r\,\hat{\sigma}_z$$

where $\hat{\sigma}_i$ are Pauli matrices acting on the two-dimensional even-parity Andreev subspace, $\Gamma = \Gamma_L + \Gamma_R$ is the total coupling to the left and right leads, $\delta\Gamma = \Gamma_L - \Gamma_R$ is the coupling asymmetry, and $\epsilon_r$ is the resonant level position controlling the effective transmission. At a weak-link phase difference of $\pi$, the two eigenvalues of [Eq. (3)](https://arxiv.org/pdf/2604.01145#page=2) are $\pm\sqrt{(\delta\Gamma)^2+\epsilon_r^2}$. Tuning the level to resonance alone therefore does not close the gap: the ballistic crossing also requires symmetric lead couplings. This is the weak-link spectrum, not the qubit splitting of the full circuit.

## Motivation

- **Dual noise protection:** The model suppresses both charge-induced relaxation and flux sensitivity without a second bosonic mode.
- **Design tradeoff:** Higher impedance flattens the transition energy against flux but narrows the range of level detunings that suppress charge-induced transitions. [Fig. 3](https://arxiv.org/pdf/2604.01145#page=4)
- **Natural platform compatibility:** Semiconducting nanowire weak links (InAs/Al), already developed for gatemon and Andreev qubit experiments, provide the high-transmission channels needed. Their small intrinsic capacitance (~0.1 fF) naturally favors the high-impedance regime.
- **Charge sensitivity:** The calculated squared charge matrix element falls by roughly four orders of magnitude near zero flux for the example parameters. This is a relative change, not a universal rate.
- **Zero-flux sweet spot:** Operating at $\varphi_{\text{ext}} = 0$ simplifies experimental operation (no precision flux biasing required) and provides additional selection-rule protection due to shared parity of the computational states under phase inversion.

## Key Metrics

| Metric | Value | Notes | Fidelity reference |
|--------|-------|-------|--------------------|
| Squared charge matrix element | ~four orders of magnitude reduction | Modeled zero-flux dip at $Z/R_Q=5$ for small detuning; not measured relaxation | [Caceres et al. 2026, Fig. 3](https://arxiv.org/pdf/2604.01145#page=4) |
| Flux dispersion | Exponentially suppressed | $\delta E_{01}$ vs $Z/R_Q$ | [Caceres et al. 2026](https://arxiv.org/abs/2604.01145) |
| Protection boundary | $Z/R_Q \approx 2E_C/(\pi\epsilon_r)$ | Low charge susceptibility below this line for positive detuning and dominant $E_C$ | [Caceres et al. 2026, Fig. 7](https://arxiv.org/pdf/2604.01145#page=9) |
| Example $E_C/h$ | 15 GHz | Model input, not an optimized value | [Caceres et al. 2026, Fig. 2](https://arxiv.org/pdf/2604.01145#page=3) |
| Operating point | $\varphi_{\text{ext}} = 0$ | Zero external flux sweet spot | [Caceres et al. 2026](https://arxiv.org/abs/2604.01145) |

## References

### Original proposal
- J. J. Caceres et al., "FerBo: a noise resilient qubit hybridizing Andreev and fluxonium states," [arXiv:2604.01145 (2026)](https://arxiv.org/abs/2604.01145)

## Linked Papers

- [[caceres-2026-ferbo-a-noise-resilient]]

## Evergreen context

- [[josephson-junction-as-nonlinear-element]] — FerBo replaces the ordinary oxide junction with a high-transmission weak link whose nonlinear Andreev physics is itself part of the protection mechanism.
- [[charge-noise-sweet-spot]] — FerBo extends the protected-operating-point idea beyond simple bosonic sweet spots, combining zero-flux biasing with Andreev-mediated relaxation suppression
- [[cos2phi]] — useful comparison point for how superconducting circuits chase dual protection with higher-harmonic or interference-based design
- [[noise-bias-and-asymmetric-error-channels]] — the Andreev-space disjoint support is best read as a built-in relaxation bias, not just a generic coherence boost

## Related Entries

- [[fluxonium]] — shares dephasing protection via phase delocalization; FerBo replaces tunnel junction with Andreev weak link
- [[andreev-spin-qubit]] — shares Andreev bound state physics; FerBo uses even-parity Andreev sector rather than spin
- [[heavy-fluxonium-qubit]] — uses disjoint support in phase space; FerBo achieves disjoint support in Andreev space instead
- [[0-pi-qubit]] — dual-protected qubit using multiple bosonic modes; FerBo uses fermion-boson hybridization instead
- [[cos2phi-qubit]] — another dual-protected superconducting circuit; requires more stringent parameters
- [[gatemon]] — same nanowire weak link platform; different operating regime
