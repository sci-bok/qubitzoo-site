---
title: Silicon Spin Qubit
entry_type: qubit
technology_family: Semiconducting
status: demonstrated
figure_reviewed: false
first_proposed_year: 1998
first_demonstrated_year: 2014
keywords:
- silicon
- Si/SiGe
- Si-MOS
- quantum dot
- spin qubit
- isotopic purification
- valley splitting
influence_score: 0.90
last_updated: '2026-12-28'
generated_by: scibok-curation
extracted_by: manual
verified_by: scibok-audit-2026-03-28
figure_renderer: "nano-banana-2"
figure_model: "google/gemini-3.1-flash-image-preview"
figure_provenance: "Figures/silicon-spin-qubit-figure.provenance.json"
---

## Figure

> [!warning] Figure withdrawn pending correction
> The blockade drawing incorrectly shows parallel spins in the lowest (2,0) orbital. Only the singlet can enter that orbital; the triplet is blocked below the excited-state threshold. The residual spinful silicon isotope is ²⁹Si, not ²⁸Si.

## Description

Silicon spin qubits encode information in an electron or hole confined in a gate-defined dot. The Hamiltonian and coherence benchmarks below describe electron spins unless specified otherwise.

Gate-defined quantum dots in silicon confine individual electrons using electrostatic potentials created by nanoscale metallic gates on a Si/SiGe or Si-MOS stack. Qubit states are the spin-up and spin-down states of a single electron, split by an external magnetic field (Zeeman splitting, typically ~14–42 GHz at 0.5–1.5 T, with $g \approx 2$ giving ~28 GHz/T). Single-qubit gates use **electric dipole spin resonance** (EDSR) via a micromagnet gradient or oscillating gate voltages exploiting spin-orbit coupling. Two-qubit gates use the **exchange interaction** $J$ between neighboring dots, controlled by barrier gate voltages.

Spin-zero ²⁸Si enrichment reduces the abundance of spinful ²⁹Si. Residual hyperfine and electrical noise still matter. A 500-pulse decoupling time is not an intrinsic Hahn-echo time.

The materials system also benefits from decades of CMOS fabrication infrastructure, making silicon the most plausible path to industrial-scale qubit manufacturing.

## Hamiltonian

Single-qubit Hamiltonian:

$$H_{1Q} = \frac{1}{2}g\mu_B B_0 \sigma_z + \frac{1}{2}g\mu_B B_{\text{ac}}(t)\sigma_x$$

Two-qubit exchange Hamiltonian:

$$H_{2Q} = J(V_B)\,\mathbf{S}_1 \cdot \mathbf{S}_2$$

With dimensionless $\mathbf S=\boldsymbol\sigma/2$, $J$ is an energy. Near resonance, $\int J\,dt/\hbar=\pi/2$ produces $\sqrt{\mathrm{SWAP}}$ in the common rotating frame. Adding a large Zeeman difference ($|\Delta E_Z|\gg |J|$) suppresses flip-flops; the leading secular interaction is $J\sigma_{z1}\sigma_{z2}/4$. A calibrated conditional phase plus local rotations can implement CZ. This is distinct from resonantly driving a conditional spin flip.

Valley splitting Hamiltonian (silicon-specific):

$$H_{\text{valley}} = v |z\rangle\langle \bar{z}| + v^* |\bar{z}\rangle\langle z|$$

For otherwise degenerate opposite valleys, the splitting is $\Delta_v=2|v|$. Small splitting can bring leakage states close to the spin transition.

## Motivation

- **CMOS compatibility:** Fabrication leverages existing semiconductor foundry processes — the only qubit technology with a direct path to billion-transistor-scale manufacturing.
- **Isotopic purification:** Reduced nuclear noise extends the coherence available for control.
- **Small footprint:** Quantum dot pitch ~60–100 nm enables extremely dense qubit arrays.
- **High-temperature operation:** Demonstrated at 1 K (vs. 10–20 mK for superconducting qubits), significantly reducing cryogenic overhead.
- **Industry backing:** Intel, GlobalFoundries, imec, and UNSW/SQC actively pursuing silicon spin qubits at foundry scale.

## Experimental Status

**Enriched silicon MOS dot — Veldhorst et al. (2014):**
- Demonstrated a single-qubit gate with fault-tolerant control fidelity of 99.6% in isotopically enriched ²⁸Si MOS device
- Ramsey: 120 μs; Hahn echo: 1.2 ms; 500-pulse CPMG: 28 ms (Fig. 3).

**Universal gate set in silicon — Noiri et al. (2022):**
- Energy-selective tunneling to adjacent reservoirs initialized and read out each spin in turn. Control took place near the charge-symmetry point with one electron in each dot.
- Each single-qubit primitive combined two conditional rotations. Randomized benchmarking gave 99.84% fidelity for each qubit. A selective conditional rotation with a phase correction implemented a 103 ns CNOT. Interleaved randomized benchmarking gave 99.51 ± 0.02% for that gate, distinct from the 98.67% average two-qubit Clifford fidelity. [Figs. 1–2 and results, pp. 2–4](https://arxiv.org/pdf/2108.02626#page=4)

**Hot silicon qubits — Petit et al. (2020):**
- Universal quantum logic at 1.1 K operating temperature
- At 1.1 K, primitive single-qubit gate fidelities were 98.7 ± 0.3% for Q1 and 99.3 ± 0.2% for Q2. Conditional rotations demonstrated two-qubit logic at the same temperature. The sweep to 1.2 K measured dephasing, not gate fidelity. [Figs. 2–3 and temperature dependence, pp. 3–5](https://arxiv.org/pdf/1910.05289#page=3)

**Six-qubit processor — Philips et al. (2022):**
- 6-qubit linear array in ²⁸Si/SiGe with nearest-neighbor exchange coupling and universal control

**Industry-compatible CMOS qubits — Steinacker, Stuyck et al. / Diraq & imec (2025):**
- First 300mm foundry-fabricated silicon spin qubits exceeding fault-tolerance threshold
- SPAM fidelity >99.9%, 1Q and 2Q gate fidelities >99%
- T₁ up to 9.5 s, T₂(Hahn) = 1.9 ms in isotopically enriched ²⁸Si

**11-qubit atom processor — Edlbauer, Wang et al. / SQC (2025):**
- 9 nuclear + 2 electron spin qubits in precision-placed phosphorus donors
- 1Q gate fidelity up to 99.99% (nuclear spin), 2Q CROT fidelity 99.64%
- Scaling demonstrated without fidelity degradation

## Key Metrics

| Metric | Value | Notes | Fidelity reference |
|--------|-------|-------|--------------------|
| 1Q gate fidelity | 99.84% | Per primitive, both spins; Clifford-based randomized benchmarking in ²⁸Si/SiGe | [Noiri et al. 2022](https://doi.org/10.1038/s41586-021-04182-y) |
| 1Q gate fidelity (nuclear) | 99.99% | P donor nuclear spin in ²⁸Si | [Edlbauer, Wang et al. / SQC 2025](https://arxiv.org/abs/2506.03567) |
| 2Q gate fidelity | 99.51 ± 0.02% | 103 ns CNOT in Si/SiGe; interleaved randomized benchmarking | [Noiri et al. 2022](https://doi.org/10.1038/s41586-021-04182-y) |
| 2Q gate fidelity (CROT) | 99.64% | Electron exchange CROT, P donors | [Edlbauer, Wang et al. / SQC 2025](https://arxiv.org/abs/2506.03567) |
| SPAM fidelity | >99.9% | 300mm CMOS foundry Si-MOS | [Steinacker, Stuyck et al. / Diraq & imec 2025](https://doi.org/10.1038/s41586-025-09531-9) |
| T₂* | 120 μs | Enriched ²⁸Si, single electron | [Veldhorst et al. 2014](https://doi.org/10.1038/nnano.2014.216) |
| T₂ (Hahn echo) | 1.2 ms | Enriched Si MOS; one refocusing pulse | [Veldhorst et al. 2014](https://doi.org/10.1038/nnano.2014.216) |
| T₂ (CPMG) | 28 ms | Same device; 500 refocusing pulses | [Veldhorst et al. 2014](https://doi.org/10.1038/nnano.2014.216) |
| T₁ | 9.5 s | 300mm CMOS foundry Si-MOS | [Steinacker, Stuyck et al. / Diraq & imec 2025](https://doi.org/10.1038/s41586-025-09531-9) |
| Operating temperature | 1.1 K | Single-qubit benchmarking and two-qubit conditional rotations | [Petit et al. 2020](https://doi.org/10.1038/s41586-020-2170-7) |
| Qubit pitch | 60–100 nm | Gate-defined dot spacing | — |

## Scaling Considerations

- **CMOS compatibility:** Fabrication leverages existing semiconductor foundry processes (Intel, GlobalFoundries, imec).
- **Valley splitting variability:** Atomic-scale interface roughness causes dot-to-dot variation in valley splitting, currently a yield limiter.
- **Wiring density:** Each dot requires ~3–5 DC gates + RF lines. Crossbar architectures and shared gate control are active research areas.
- **Operating temperature:** Demonstrations at 1 K (vs. 10–20 mK for superconducting) significantly reduce cryogenic overhead.
- **Largest demonstrated (gate-defined QD):** 6-qubit linear array (Philips et al. 2022), 12-dot devices in testing.
- **Largest demonstrated (donor-based):** 11-qubit atom processor with 9 nuclear + 2 electron spin qubits (SQC, 2025).
- **Industrial fabrication:** Diraq/imec demonstrated fault-tolerant-threshold fidelities on standard 300mm CMOS line (2025).

## References

### Original proposal
- D. Loss and D. P. DiVincenzo, "Quantum computation with quantum dots," [Phys. Rev. A 57, 120 (1998)](https://doi.org/10.1103/PhysRevA.57.120) — [arXiv:cond-mat/9701055](https://arxiv.org/abs/cond-mat/9701055)

### Experimental demonstrations
- M. Veldhorst et al., "An addressable quantum dot qubit with fault-tolerant control-fidelity," [Nat. Nanotechnol. 9, 981 (2014)](https://doi.org/10.1038/nnano.2014.216)
- A. Noiri et al., "Fast universal quantum gate above the fault-tolerance threshold in silicon," [Nature 601, 338 (2022)](https://doi.org/10.1038/s41586-021-04182-y) — [arXiv:2108.02626](https://arxiv.org/abs/2108.02626)
- L. Petit et al., "Universal quantum logic in hot silicon qubits," [Nature 580, 355 (2020)](https://doi.org/10.1038/s41586-020-2170-7) — [arXiv:1910.05289](https://arxiv.org/abs/1910.05289)
- S. G. J. Philips et al., "Universal control of a six-qubit quantum processor in silicon," [Nature 609, 919 (2022)](https://doi.org/10.1038/s41586-022-05117-x) — [arXiv:2202.09252](https://arxiv.org/abs/2202.09252)
- P. Steinacker, N. D. Stuyck et al., "A 300 mm foundry silicon spin qubit unit cell exceeding 99% fidelity in all operations," [Nature 646, 81 (2025)](https://doi.org/10.1038/s41586-025-09531-9) — [arXiv:2410.15590](https://arxiv.org/abs/2410.15590)
- H. Edlbauer, J. Wang et al., "An 11-qubit atom processor in silicon," [Nature 648, 569 (2025)](https://doi.org/10.1038/s41586-025-09827-w) — [arXiv:2506.03567](https://arxiv.org/abs/2506.03567)

## Linked Papers

- [[noiri-2022-silicon-1q-fidelity]]
- [[veldhorst-2014-silicon-coherence]]
- [[petit-2020-hot-silicon]]
- [[philips-2022-universal-control-six]]
- [[steinacker-2025-300mm-foundry-silicon]]
- [[edlbauer-2025-11-qubit-atom-processor]]
- [[golovach-2006-electric-dipole-induced-spin-resonance]]
- [[hendrickx-2020-fast-two-qubit-logic-holes-germanium]]
- [[hendrickx-2021-ge-4qubit]]
- [[jiang-2025-sige-rx-resonator]]
- [[kane-1998-silicon-nuclear-spin]]
- [[loss-divincenzo-1998-quantum-dots]]
- [[nowack-2007-coherent-control-electric-fields]]
- [[reed-2016-reduced-sensitivity-charge-noise]]
- [[scappucci-2021-ge-review]]
- [[shim-2014-bottom-up-sc]]

## Evergreen context

- [[divincenzo-criteria]] — silicon is one of the cleanest examples of a platform competing on every criterion at once: long coherence, high-fidelity gates, scalable fabrication, and qubit-specific readout
- [[spin-orbit-coupling-for-qubit-control]] — clarifies why silicon usually needs micromagnets or synthetic SOC, unlike hole-spin devices
- [[exchange-interaction-in-quantum-dots]] — barrier-tuned exchange remains the standard entangling mechanism in gate-defined silicon dot arrays
- [[heisenberg-exchange-in-quantum-dots]] — useful when the silicon-specific device story has already been absorbed and the remaining question is whether exchange is being used as a $\sqrt{\text{SWAP}}$-style entangler or in the Zeeman-mismatched CZ limit
- [[sqrt-swap-as-universal-gate]] — the cleanest gate-level lens for the short exchange pulses used in neighboring-dot silicon entangling gates
- [[decoherence-free-subspace]] — the unifying symmetry-protection concept behind the encoded singlet-triplet and exchange-only branches implemented in silicon; explains why uniform-field noise is passively rejected in these encoded manifolds

## Related Entries

- [[spin-qubit]] — General spin qubit concept
- [[loss-divincenzo-qubit]] — Original Loss-DiVincenzo proposal
- [[singlet-triplet-qubit]] — Two-electron encoding variant
- [[exchange-only-qubit]] — Three-electron variant with all-electrical control
- [[hole-spin-qubit]] — Hole-spin variant with intrinsic spin-orbit coupling
- [[kane-qubit]] — Donor-based silicon spin qubit
