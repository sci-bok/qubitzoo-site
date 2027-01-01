---
title: Quantum Transduction
entry_type: infrastructure
technology_family: Cross-Platform
status: demonstrated
figure_reviewed: false
keywords:
- transduction
- microwave-to-optical
- frequency conversion
- quantum interconnect
- quantum network
- electro-optic
- piezoelectric
- optomechanical
influence_score: 0.80
last_updated: '2027-01-01'
generated_by: scibok-curation
extracted_by: manual
verified_by: scibok-manual-2026-03-21
figure_renderer: "nano-banana-2"
figure_model: "google/gemini-3.1-flash-image-preview"
figure_provenance: "Figures/quantum-transduction-figure.provenance.json"
---

## Figure

> [!warning] Figure withdrawn pending correction
> Panel (c) gives a 50% efficiency without defining the measurement boundaries. It does not represent the qubit-to-detector experiment below.

## Description

Quantum transduction transfers quantum information between physical carriers. For example, a superconducting processor can exchange excitations with a microwave mode, while a fiber link carries optical photons. A converter must preserve coherence as well as transfer energy. A count of output photons alone does not measure the fidelity of an arbitrary input state.

## Hamiltonian

One route uses a mechanical mode as an intermediary. In the experiment below a qubit first swaps an excitation into that mode. A red-sideband optical pulse then converts a phonon to an optical photon. [Mirhosseini et al., Fig. 4](https://arxiv.org/pdf/2004.04838#page=6)

For the second step, let $a$ describe optical fluctuations about the pump field and $b$ the mechanical mode. On resonance in the interaction picture, linearizing about the strong pump and retaining the resonant exchange terms gives

$$H_{\rm int}/\hbar=G a^\dagger b + G^* a b^\dagger.$$

Here $G$ is a pump-enhanced coupling in angular-frequency units. The pump supplies the frequency difference. This model describes one conversion step, not direct electro-optic conversion or the entire link. [Optical readout, p. 5](https://arxiv.org/pdf/2004.04838#page=5)

## Motivation

An optical link could connect distant cryogenic nodes. The conversion probability sets part of the link rate; false counts can degrade the state conditioned on a detection.

## Experimental Status

**Pulsed qubit readout — Mirhosseini et al. (2020 preprint).** The transducer combined aluminum nitride piezoelectric elements with silicon optomechanics. The optical counts tracked qubit Rabi oscillations. [Device, Fig. 1](https://arxiv.org/pdf/2004.04838#page=2); [readout, Fig. 4](https://arxiv.org/pdf/2004.04838#page=6)

- The probability of transferring an excitation from the qubit to the mechanical mode was $(75\pm3)\%$ at a swap time of 104 ns. This step ends before optical conversion. [Fig. 3](https://arxiv.org/pdf/2004.04838#page=5)
- With a 38 ns integration window, the optical click probabilities with and without a qubit π pulse were $(1.38\pm0.14)\times10^{-5}$ and $(0.50\pm0.09)\times10^{-5}$. Their difference gives the overall efficiency $\eta_t=P_\pi-P_0=(0.88\pm0.16)\times10^{-5}$. The qubit-referred added noise was $P_0/\eta_t=0.57\pm0.2$. [Analysis, p. 5](https://arxiv.org/pdf/2004.04838#page=5); [Fig. 4](https://arxiv.org/pdf/2004.04838#page=6)

## Key Metrics

| Metric | Value | Notes | Fidelity reference |
|--------|-------|-------|--------------------|
| Qubit-to-mechanics swap | 75 ± 3% | Internal transfer at 104 ns | [Mirhosseini et al., Fig. 3](https://arxiv.org/pdf/2004.04838#page=5) |
| Overall detection efficiency | $(0.88\pm0.16)\times10^{-5}$ | Excess click probability per trial, including collection and detection | [Mirhosseini et al., Fig. 4](https://arxiv.org/pdf/2004.04838#page=6) |
| Added noise | $0.57\pm0.2$ | Referred to the qubit, same window | [Mirhosseini et al., p. 5](https://arxiv.org/pdf/2004.04838#page=5) |

## Scaling Considerations

Longer collection can capture more photons but also more background. Compare experiments at stated integration times and with the same input and output boundaries. [Readout model, p. 10](https://arxiv.org/pdf/2004.04838#page=10)

## References

### Review
- N. Lauk et al., "Perspectives on quantum transduction," [Quantum Sci. Technol. 5, 020501 (2020)](https://doi.org/10.1088/2058-9565/ab788a)

### Key experiments
- M. Mirhosseini et al., "Superconducting qubit to optical photon transduction," [Nature 588, 599 (2020)](https://doi.org/10.1038/s41586-020-3038-6) — [arXiv:2004.04838](https://arxiv.org/abs/2004.04838)

### Cavity electro-optics
- L. Fan et al., "Superconducting cavity electro-optics: A platform for coherent photon conversion between superconducting and photonic circuits," [Sci. Adv. 4, eaar4994 (2018)](https://doi.org/10.1126/sciadv.aar4994)

## Linked Papers

- [[lauk-2020-transduction-review]]
- [[fan-2018-superconducting-cavity-electro]]
- [[mirhosseini-2020-superconducting-qubit-optical]]
- [[sahu-2022-quantum-enabled-operation-microwave-optical-interface]]
- [[zhao-2025-quantum-enabled-microwave-optical-transduction-silicon-nanomechanics]]
- [[gautam-2026-coherent-microwave-to-optical-transduction-with]]

## Evergreen context

- [[divincenzo-criteria]] — transduction matters because most microwave-native qubits satisfy the computing criteria but fail the communication criteria until a stationary-to-flying qubit interface is added.
- [[quantum-hardware]] — this is not a qubit modality by itself but a systems-level interconnect layer that turns otherwise isolated chips into modular quantum hardware.
- [[spin-photon-interfaces-separate-emission-collection-and-wavelength-matching]] — transduction and native spin-photon emission are the two architectural paths to networking; this evergreen's three-part framework (emission quality, collection efficiency, wavelength matching) makes the comparison explicit rather than collapsing all three into a single generic "optical interface" score.
- [[coherence-time-hierarchy]] — transduction latency and added noise must both fit within the coherence budget that the qubit and the deployed code define; the hierarchy determines whether a transduced link or a native-emission path preserves usable entanglement under realistic cryogenic and fiber constraints.
- [[noise-bias-and-asymmetric-error-channels]] — Model loss of the signal separately from false counts in the output channel.

## Related Entries

- [[circuit-qed]] — Microwave-frequency quantum information that transduction aims to convert
- [[dual-rail-photonic-qubit]] — Optical-frequency quantum information target
- [[t-center-qubit]] — Silicon spin-photon interface with native telecom emission (alternative to transduction)
