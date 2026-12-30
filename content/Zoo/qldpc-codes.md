---
title: Quantum Low-Density Parity-Check (qLDPC) Codes
entry_type: encoding
technology_family: Codes
moc_facets: [Cross-Platform]
figure_reviewed: false
keywords:
- qLDPC
- quantum error correction
- constant overhead
- fault tolerance
- hypergraph product
- balanced product
- asymptotically good codes
influence_score: 0.88
last_updated: '2026-12-30'
generated_by: scibok-curation
extracted_by: manual
verified_by: scibok-manual-2026-03-21
figure_renderer: "nano-banana-2"
figure_model: "google/gemini-3.1-flash-image-preview"
figure_provenance: "Figures/qldpc-codes-figure.provenance.json"
---

## Figure

> [!warning] Figure withdrawn pending correction
> The illustrated X and Z checks overlap on an odd number of qubits in some rows, contradicting the commutation condition below.

## Description

A quantum low-density parity-check (qLDPC) code family admits stabilizer generators with two bounds independent of block size: how many qubits each check touches and how many checks touch each qubit. These bounds describe connectivity, not geometry. For example, the [toric code](https://arxiv.org/pdf/2111.03654#page=48) has local checks, yet its encoding rate falls as the lattice grows.

**Sparsity alone does not guarantee constant overhead.** A family with $k\ge Rn$ for a fixed $R>0$ uses at most $1/R$ data qubits per logical qubit. That count excludes check ancillas and the cost of routing, decoding and implementing gates.

Hypergraph products already provided positive rate with distance proportional to $\sqrt n$ for suitable inputs. Fiber bundles, lifted products and balanced products subsequently improved distance bounds. [Panteleev and Kalachev, pp. 3–4](https://arxiv.org/pdf/2111.03654#page=3) used a lifted product to achieve positive rate and linear distance simultaneously. Their quantum result is distinct from their classical local-testability theorem.

## Stabilizer Formalism

For a [binary CSS code](https://arxiv.org/pdf/2111.03654#page=2), the rows of $H_X$ and $H_Z$ specify the supports of X and Z checks. Each X check must overlap each Z check on an even number of qubits:

$$H_X H_Z^T = 0 \pmod{2}$$

For a qLDPC family these matrices have bounded row and column weights. Ranks below are over $\mathbb{F}_2$, so redundant checks do not reduce $k$.
- $n$ = number of physical qubits
- $k = n - \text{rank}(H_X) - \text{rank}(H_Z)$ = number of logical qubits
- $d$ = minimum weight of a non-trivial logical operator

## Motivation

A growing distance makes a nontrivial logical operator harder to realize with a small number of physical errors. A positive rate lets many logical qubits share that protection. The question is whether the same family achieves both while keeping checks sparse.

## Key Metrics

| Metric | Value | Notes | Fidelity reference |
|--------|-------|-------|--------------------|
| Encoding rate $k/n$ | $\ge R$ | For any fixed $0<R<1$, there exists such a family; not a bound for all qLDPC codes | [Panteleev and Kalachev, Theorem 2](https://arxiv.org/pdf/2111.03654#page=3) |
| Distance $d$ | $\Theta(n)$ | Same family, asymptotic result, not a finite-device benchmark | [Panteleev and Kalachev, Theorem 2](https://arxiv.org/pdf/2111.03654#page=3) |

## Scaling Considerations

- **Layout:** A bounded number of interactions per qubit does not bound their physical length. Check the actual layout and syndrome-extraction circuit before estimating hardware cost.
- **Decoding:** The existence theorem does not give a circuit-level threshold. A threshold comparison needs a specified code family, noise model, syndrome schedule and decoder. [Remark 1](https://arxiv.org/pdf/2111.03654#page=3) distinguishes the quantum decoding conjecture in that paper from the proven code parameters.

## References

### Original proposal (asymptotically good)
- P. Panteleev and G. Kalachev, "Asymptotically good Quantum and locally testable classical LDPC codes," [STOC 2022](https://doi.org/10.1145/3519935.3520017) — [arXiv:2111.03654](https://arxiv.org/abs/2111.03654)

### Key constructions
- J.-P. Tillich and G. Zémor, "Quantum LDPC codes with positive rate and minimum distance proportional to the square root of the blocklength," [IEEE Trans. Inf. Theory 60, 1193 (2014)](https://doi.org/10.1109/TIT.2013.2292061) — [arXiv:0903.0566](https://arxiv.org/abs/0903.0566)
- N. P. Breuckmann and J. N. Eberhardt, "Balanced Product Quantum Codes," [IEEE Trans. Inf. Theory 67, 6653 (2021)](https://doi.org/10.1109/TIT.2021.3097347) — [arXiv:2012.09271](https://arxiv.org/abs/2012.09271)

### Related theory
- M. B. Hastings, J. Haah, and R. O'Donnell, "Fiber bundle codes: breaking the $n^{1/2}\text{polylog}(n)$ barrier for quantum LDPC codes," [STOC 2021](https://doi.org/10.1145/3406325.3451005) — [arXiv:2009.03921](https://arxiv.org/abs/2009.03921)

## Linked Papers

- [[panteleev-2022-asymptotically-good]]
- [[breuckmann-2021-balanced-product-codes]]
- [[hastings-2021-fiber-bundle-codes]]
- [[tillich-2014-ldpc-codes-positive]]

## Evergreen context

- [[threshold-theorem]] — qLDPC matters only insofar as its constant-rate promise still lives in a realistic below-threshold regime
- [[erasure-error-vs-pauli-error]] — a useful lens for reading qLDPC threshold claims, since decoder advantages depend strongly on whether the hardware exposes flagged loss or ordinary Pauli noise
- [[noise-bias-and-asymmetric-error-channels]] — keeps a second decoder assumption explicit: even after separating flagged erasures, the unflagged residual may be strongly biased among $X$, $Y$, and $Z$ errors

## Related Entries

- [[surface-code-logical-qubit]] — Local 2D example of the broader qLDPC class
- [[color-code-logical-qubit]] — Another local 2D code with transversal gates
- [[floquet-codes]] — Dynamical codes that may help implement qLDPC on local hardware
