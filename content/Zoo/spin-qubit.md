---
title: Spin Qubit (Loss-DiVincenzo)
entry_type: qubit
technology_family: Semiconducting
status: demonstrated
figure_reviewed: true
first_proposed_year: 1998
first_demonstrated_year: 2004
keywords:
- spin qubit
- quantum dot
- semiconductor
- loss divincenzo
- exchange interaction
- silicon
- germanium
- single electron
influence_score: 0.88
last_updated: '2026-03-21'
generated_by: scibok-curation
extracted_by: scibok
verified_by: scibok-manual-2026-03-21
figure_renderer: "nano-banana-2"
figure_model: "google/gemini-3.1-flash-image-preview"
figure_provenance: "Figures/spin-qubit-figure.provenance.json"
figure_reviewed_by: "Codex scientific visual audit 2026-08-05"
figure_reviewed_at: "2026-08-05T04:28:42.433368+00:00"
---

## Figure

![[spin-qubit-figure.png]]

## Description

The semiconductor spin qubit, proposed by Loss and DiVincenzo in 1998, encodes quantum information in the spin state of a single electron (or hole) confined in a gate-defined quantum dot. The qubit states are the spin-up $|\!\uparrow\rangle$ and spin-down $|\!\downarrow\rangle$ states of the electron, split by the Zeeman energy $E_Z = g\mu_B B$ in an applied magnetic field.

Single-qubit gates are performed via electron spin resonance (ESR) — applying an oscillating magnetic field at the Larmor frequency — or, more commonly in modern implementations, via **electric-dipole spin resonance (EDSR)**, which uses an oscillating electric field combined with spin-orbit coupling or a micromagnet field gradient to drive spin rotations electrically. Electric driving is strongly preferred because it can be delivered through existing gate electrodes and is far easier to localize to individual qubits.

Two-qubit gates exploit the **Heisenberg exchange interaction** $J(t)$ between neighboring dots, controlled by the tunnel barrier gate voltage. A $\sqrt{\text{SWAP}}$ gate — the exchange interaction applied for a calibrated duration — is a universal two-qubit entangling gate.

The major materials platforms are:
- **Si/SiGe heterostructures**: lower spin-orbit coupling, longer $T_2$, isotopic purification ($^{28}\text{Si}$) removes nuclear spin noise.
- **Si MOS (metal-oxide-semiconductor)**: CMOS-compatible fabrication, sharp interfaces.
- **Ge/SiGe hole spin qubits**: strong spin-orbit coupling enables all-electric control without micromagnets, but shorter coherence.
- **GaAs**: historically first demonstrations, but nuclear spin bath limits $T_2$ to ~μs without dynamical decoupling.

## Hamiltonian

Single spin in a magnetic field with exchange coupling to a neighbor:

$$H = \frac{1}{2}g\mu_B B\,\sigma_z + J(t)\,\mathbf{S}_1 \cdot \mathbf{S}_2$$

where $g$ is the electron $g$-factor, $\mu_B$ is the Bohr magneton, $B$ is the applied field, and $J(t)$ is the exchange coupling controlled by the inter-dot barrier gate voltage:

$$J \propto \frac{4t_c^2}{U}$$

with $t_c$ the tunnel coupling and $U$ the on-site Coulomb repulsion. In the Hubbard model limit, the two-electron, two-dot Hamiltonian is:

$$H = \sum_\sigma \epsilon_\sigma (n_{L\sigma} + n_{R\sigma}) + t_c\sum_\sigma(c^\dagger_{L\sigma}c_{R\sigma} + \text{h.c.}) + U\sum_i n_{i\uparrow}n_{i\downarrow}$$

## Motivation

Semiconductor spin qubits promise integration with existing CMOS fabrication infrastructure, enabling potential scaling to millions of qubits using industrial foundry processes. The electron spin is naturally a two-level system with weak coupling to the solid-state environment (especially in isotopically purified $^{28}\text{Si}$, where the nuclear spin bath is eliminated). Qubit pitches of $\sim 100\,\text{nm}$ are orders of magnitude smaller than superconducting or trapped-ion qubits.

## Experimental Status

**Original proposal — Loss and DiVincenzo (1998):**
- Proposed single-spin qubits in gate-defined quantum dots with exchange-based two-qubit gates
- Established the foundational architecture for semiconductor quantum computing

**Isotopic purification breakthrough:**
- Isotopic purification of silicon ($^{28}\text{Si}$) eliminates hyperfine decoherence, achieving $T_2^* > 100\,\mu\text{s}$

**Single-qubit gate fidelities — Yoneda et al. (2018):**
- Single-qubit gate fidelities $> 99.9\%$ demonstrated in $^{28}\text{Si}$ quantum dots
- Coherence limited by charge noise, not magnetic noise

**Two-qubit gate fidelities (2022):**
- Noiri et al. (2022): Fast universal quantum gate above the fault-tolerance threshold in silicon, $> 99.5\%$ two-qubit fidelity
- Xue et al. (2022): Quantum logic with spin qubits crossing the surface code threshold
- Mills et al. (2022): Two-qubit silicon quantum processor with operation fidelity exceeding 99%

**Multi-qubit processors — Philips et al. (2022):**
- Universal control of a six-qubit quantum processor in silicon
- Demonstrated all-to-all connectivity within the six-qubit register

**Error correction milestone (2024):**
- Above-threshold quantum error correction demonstrated in spin qubits

**CMOS compatibility:**
- CMOS-compatible fabrication demonstrated at Intel, imec, and CEA-Leti

## Key Metrics

| Metric | Value | Notes | Fidelity reference |
|--------|-------|-------|--------------------|
| $T_1$ | 1–50 s | Spin relaxation in Si at ~100 mK | [Zwanenburg et al. 2013](https://doi.org/10.1103/RevModPhys.85.961) |
| $T_2^*$ | 1–120 μs | $^{28}$Si; GaAs ~10 ns without echo | — |
| $T_2$ (echo) | 1–28 ms | $^{28}$Si with Hahn echo | — |
| 1Q gate fidelity | 99.9–99.96% | $^{28}$Si, randomized benchmarking | [Yoneda et al. 2018](https://doi.org/10.1038/s41565-017-0014-x) |
| 2Q gate fidelity | 99.5–99.8% | Exchange-based $\sqrt{\text{SWAP}}$ | [Noiri et al. 2022](https://doi.org/10.1038/s41586-021-04182-y) |
| Readout fidelity | 97–99.5% | Spin-to-charge conversion + charge sensor | [Noiri et al. 2022](https://doi.org/10.1038/s41586-021-04182-y) |
| Gate time (1Q) | 50 ns – 1 μs | EDSR or ESR | — |
| Gate time (2Q) | 5–200 ns | Exchange pulse | — |
| Qubit pitch | ~80–150 nm | Gate-defined dot spacing | — |
| Operating temperature | 20 mK – 1 K | Hot-electron demonstrations at 1+ K | — |
| Connectivity | Nearest-neighbor | Exchange coupling between adjacent dots | — |

## Scaling Considerations

- Qubit pitch of ~100 nm is orders of magnitude smaller than superconducting (~mm) or trapped-ion (~μm) qubits
- CMOS foundry compatibility enables potential mass production using existing semiconductor infrastructure
- Nearest-neighbor connectivity requires routing strategies for non-local gates
- Cryogenic CMOS control electronics co-integrated on-chip is an active research frontier
- Hot-qubit operation above 1 K would dramatically reduce cooling requirements

## Extracted Figures

![[spin-qubit-paper-fig-1.png]]

![[spin-qubit-paper-fig-2.png]]

## References

### Original proposal
- D. Loss and D. P. DiVincenzo, "Quantum computation with quantum dots," [Phys. Rev. A 57, 120 (1998)](https://doi.org/10.1103/PhysRevA.57.120)

### Single-qubit gates
- J. Yoneda et al., "A quantum-dot spin qubit with coherence limited by charge noise and fidelity higher than 99.9%," [Nat. Nanotechnol. 13, 102 (2018)](https://doi.org/10.1038/s41565-017-0014-x)

### Two-qubit gates
- A. Noiri et al., "Fast universal quantum gate above the fault-tolerance threshold in silicon," [Nature 601, 338 (2022)](https://doi.org/10.1038/s41586-021-04182-y)
- X. Xue et al., "Quantum logic with spin qubits crossing the surface code threshold," [Nature 601, 343 (2022)](https://doi.org/10.1038/s41586-021-04273-w)
- A. R. Mills et al., "Two-qubit silicon quantum processor with operation fidelity exceeding 99%," [Sci. Adv. 8, eabn5130 (2022)](https://doi.org/10.1126/sciadv.abn5130)

### Multi-qubit processors
- S. G. J. Philips et al., "Universal control of a six-qubit quantum processor in silicon," [Nature 609, 919 (2022)](https://doi.org/10.1038/s41586-022-05117-x)

### Reviews
- F. A. Zwanenburg et al., "Silicon quantum electronics," [Rev. Mod. Phys. 85, 961 (2013)](https://doi.org/10.1103/RevModPhys.85.961)

## Linked Papers

- [[loss-divincenzo-1998-quantum-dots]]
- [[divincenzo-2000-exchange-only]]
- [[hendrickx-2020-fast-two-qubit-logic-holes-germanium]]
- [[hendrickx-2021-ge-4qubit]]
- [[kane-1998-silicon-nuclear-spin]]
- [[martins-2016-symmetric-exchange-gates]]
- [[medford-2013-rx-qubit]]
- [[mills-2022-qubit-silicon-processor]]
- [[noiri-2022-silicon-1q-fidelity]]
- [[petersson-2010-semiconductor-charge]]
- [[petit-2020-hot-silicon]]
- [[petta-2005-singlet-triplet]]
- [[philips-2022-universal-control-six]]
- [[reed-2016-reduced-sensitivity-charge-noise]]
- [[scappucci-2021-ge-review]]
- [[shi-2012-fast-hybrid-double-dot]]
- [[shim-2016-aeon]]
- [[steinacker-2025-300mm-foundry-silicon]]
- [[veldhorst-2014-silicon-coherence]]
- [[xue-2022-logic-spin-qubits]]
- [[yoneda-2018-dot-spin-qubit]]
- [[zwanenburg-2013-silicon-electronics]]
- [[gzyl-2026-emission-dynamics-in-zincblende]]
- [[xue-2026-controllable-interaction-between-photons]]
- [[allende-2026-a-spin-bond-theory-unifying]]
- [[pinchenkova-2026-parity-resolved-quantum-capacitance-and]]
- [[takeda-2026-assessing-fidelity-limiting-factors-and]]
- [[leng-2026-phonon-assisted-transport-and-hole-phonon]]
- [[wuttig-2026-probing-impurity-quantum-criticality]]
- [[niu-2026-gate-control-of-g-factor]]
- [[chattopadhyay-2026-quantum-mpemba-speedups-in]]
- [[willmes-2026-enhanced-intrinsic-spin-orbit-driving]]
- [[vaxevani-2026-parity-dependent-coupling-of-molecular]]
- [[bogaczewicz-2026-signatures-of-inter-sideband-coherence]]
- [[peil-2026-predictive-wavelength-tailoring-of]]
- [[wang-2026-scalar-spin-chirality-from]]
- [[raghuvanshi-2026-phonon-limited-detection-thresholds-for]]
- [[vaidhyanathan-2026-qarray-a-physics-informed-gpu-accelerated]]
- [[richter-2026-low-frequency-charge-noise-in]]
- [[sotiropoulos-2026-photo-induced-wavelength-tuning-of]]
- [[mcintyre-2026-one-clean-qubit-spectroscopy-of-simulated]]
- [[huang-2026-enhancing-charge-stability-of]]
- [[ni-2026-in-situ-quantum-optical-measurement]]
- [[pelloux-prayer-2026-highly-uniform-first-electron-position]]
- [[salamon-2026-a-programmable-quantum-photonic]]
- [[ivlev-2026-sparse-qubit-operation-in]]
- [[richter-2026-numerically-exact-simulation-of]]
- [[parhi-2026-from-solid-state-spin-defects]]
- [[su-2026-deterministic-generation-of-large-scale]]
- [[zollner-2026-observation-of-correlations-beyond]]
- [[santos-2026-energetics-of-fault-tolerant-spin-qubit]]
- [[kobayashi-2026-phase-engineering-of-odd]]
- [[siegel-2026-nest-ultra-high-rate-qldpc-codes]]
- [[yamada-2026-electronic-driving-of-torsional]]
- [[hodgson-2026-high-fidelity-entanglement-of-two]]
- [[mrowinski-2026-broadband-emitter-localization-and]]
- [[kawa-2026-a-semiconductor-photon-pair-source]]
- [[strzaka-2026-qubit-environment-entanglement-in-pure]]
- [[jiang-2026-coherent-optical-control-of]]
- [[wijesundara-2026-probing-fluctuations-in-photon]]
- [[gorski-2026-influence-of-pairing-and]]
- [[wang-2026-micromagnet-engineering-for-enhanced]]
- [[murphy-2026-radio-frequency-electron-cascade-in]]
- [[johannsen-2026-exact-fermionic-matrix-elements]]
- [[incerti-medici-2026-towards-optimal-routing-strategies]]
- [[wang-2026-full-edge-control-of]]
- [[abdullah-2026-energy-filtered-readout-preserves-gap-enhanced]]
- [[bharadwaj-2026-a-resonant-tunneling-quantum-dot]]
- [[adriano-2026-quantum-simulation-of-electronic]]
- [[studenikin-2026-sound-wave-interference-reveals-the]]
- [[yu-2026-kinetic-cluster-embedding-for]]
- [[rychetsky-2026-fno-based-inverse-co-design-of]]
- [[lefloic-2026-trapping-photo-carriers-in-undoped]]
- [[wiedemann-2026-near-quantum-limited-readout-for-the]]
- [[das-2026-anisotropic-g-tensor-and-strong]]
- [[andersson-2026-coherent-electrometer-using-hybridised]]
- [[pengerla-2026-deterministically-fabricated-c-band-single]]
- [[zhang-2026-trajectory-dependent-decoherence-and-leakage]]
- [[o-connor-2026-theory-of-optical-and]]
- [[joseph-2026-enhancing-valley-splitting-in]]
- [[miglani-2026-spin-shuttling-through-quantum-dot]]
- [[kong-2026-industrial-rpcvd-growth-of]]

## Evergreen context

- [[divincenzo-criteria]] — this is the platform-level checklist that makes spin qubits legible across coherence, control, readout, and scalability at once
- [[spin-orbit-coupling-for-qubit-control]] — explains why modern devices favor electrically driven EDSR over local oscillating magnetic fields
- [[exchange-interaction-in-quantum-dots]] — the device-and-materials view of how neighboring dots generate the native nearest-neighbor coupling resource
- [[heisenberg-exchange-in-quantum-dots]] — the Hamiltonian-first lens for why barrier pulses turn that resource into partial-SWAP or exchange-phase gates rather than arbitrary two-qubit control
- [[sqrt-swap-as-universal-gate]] — the gate-level consequence of pulsing that exchange interaction for the right area
- [[decoherence-free-subspace]] — explains how the encoded singlet-triplet, exchange-only, and aeon variants achieve passive noise protection through collective-noise symmetry rather than active correction

## Related Entries

- [[loss-divincenzo-qubit]] — detailed entry on the original proposal
- [[singlet-triplet-qubit]] — two-electron variant using singlet-triplet encoding
- [[exchange-only-qubit]] — three-electron all-exchange variant
- [[aeon-qubit]] — always-on exchange-only sweet-spot variant
- [[semiconductor-charge-qubit]] — charge-degree-of-freedom encoding
- [[kane-qubit]] — donor-based spin qubit in silicon
