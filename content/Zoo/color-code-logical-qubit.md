---
title: Color-Code Logical Qubit
entry_type: encoding
technology_family: Cross-Platform
moc_facets: [Codes]
status: demonstrated
first_proposed_year: 2006
keywords:
- color code
- logical qubit
- topological qec
- transversal gates
- stabilizer code
influence_score: 0.77
last_updated: '2027-01-02'
generated_by: scibok-curation
verified_by: scibok-manual-2026-03-21
figure_reviewed: false
figure_renderer: "nano-banana-2"
figure_model: "google/gemini-3.1-flash-image-preview"
figure_provenance: "Figures/color-code-logical-qubit-figure.provenance.json"
---

## Figure

> [!warning] Figure withdrawn pending correction
> Panel (a) gives adjacent faces the same label and places data sites on edges without a third link. The highlighted path in (b) does not specify a valid logical support.

## Description

In a two-dimensional color code, qubits sit on vertices. Three edges meet at each bulk vertex, and adjacent faces have different colors in a three-coloring. Each face carries **both** an X check and a Z check on the same qubits. [Bombin and Martin-Delgado, p. 2](https://arxiv.org/pdf/quant-ph/0605138#page=2)

## Stabilizers and logical operators

$$S_f^X=\prod_{i\in f} X_i,\qquad S_f^Z=\prod_{i\in f} Z_i,\qquad H=-\sum_f(S_f^X+S_f^Z).$$

Checks of opposite types commute because their supports overlap on an even number of vertices. The common +1 eigenspace is the ground space of this ideal Hamiltonian. An experimental processor can instead measure the checks with ancillas. [Eq. (13)](https://arxiv.org/pdf/quant-ph/0605138#page=4); [Ryan-Anderson et al., PRX](https://doi.org/10.1103/PhysRevX.11.041058), Fig. 1.

A triangular patch with one boundary of each color encodes one qubit. Logical operators can be drawn as three strings meeting at a junction, one arm reaching each boundary. For the seven-qubit example in Ryan-Anderson et al., the three face supports are $\{1,2,3,4\}$, $\{2,3,5,6\}$ and $\{3,4,6,7\}$. Both logical X and logical Z can use sites 5, 6 and 7. That triple overlaps every face evenly but overlaps itself oddly, so the two logical operators anticommute. [Fig. 3](https://arxiv.org/pdf/quant-ph/0605138#page=3); [Ryan-Anderson et al., PRX](https://doi.org/10.1103/PhysRevX.11.041058), p. 2, Fig. 1.

## Transversal gates

Hadamard exchanges X and Z on each face. A bitwise CNOT between corresponding sites of two identical triangular blocks implements logical CNOT. The phase gate needs more care. [Clifford operations, p. 3](https://arxiv.org/pdf/quant-ph/0605138#page=3)

Applying $S=\operatorname{diag}(1,i)$ at every site sends a weight-$w$ face check $S_f^X$ to $(-1)^{w/2}S_f^X S_f^Z$ for even $w$. A hexagon gives a minus sign. The uniform construction works for faces of weight divisible by four. With $n\equiv3\pmod 4$ physical qubits in the triangular block, physical $S$ on every qubit implements logical $S^\dagger$. [Fig. 4 and text](https://arxiv.org/pdf/quant-ph/0605138#page=4) Thus the seven-qubit example uses physical $S^\dagger$ on all seven sites for logical $S$.

## Experimental Status

Ryan-Anderson et al. used seven data qubits and three syndrome ancillas in a trapped-ion processor. They prepared logical Pauli eigenstates, used flagged syndrome circuits with conditional extra measurements and decoded in real time. Final destructive readout allowed one last syndrome correction. [Ryan-Anderson et al., PRX](https://doi.org/10.1103/PhysRevX.11.041058), pp. 1–2, 4–6.

The mean logical error **per QEC cycle** was $1.75(4)\times10^{-2}$ from exponential fits for six logical Pauli eigenstates. The zero-cycle preparation and measurement error was $1.7(2)\times10^{-3}$ on average. Neither number is a logical gate fidelity or a memory lifetime. [Ryan-Anderson et al., PRX](https://doi.org/10.1103/PhysRevX.11.041058), p. 6, Fig. 4 and Table III.

## Key Metrics

| Metric | Value | Notes | Fidelity reference |
|--------|-------|-------|--------------------|
| Code distance | 3 | One encoded qubit in seven data qubits | [Ryan-Anderson et al., PRX](https://doi.org/10.1103/PhysRevX.11.041058), pp. 1–2 |
| Logical preparation and measurement error | $1.7(2)\times10^{-3}$ | Mean at zero cycles | [Ryan-Anderson et al., PRX](https://doi.org/10.1103/PhysRevX.11.041058), Table III |
| Logical error per cycle | $1.75(4)\times10^{-2}$ | Mean fitted error over six input states | [Ryan-Anderson et al., PRX](https://doi.org/10.1103/PhysRevX.11.041058), Table III |

## References

- H. Bombin and M. A. Martin-Delgado, [Topological Quantum Distillation](https://doi.org/10.1103/PhysRevLett.97.180501), Phys. Rev. Lett. (2006).
- C. Ryan-Anderson et al., [Realization of Real-Time Fault-Tolerant Quantum Error Correction](https://doi.org/10.1103/PhysRevX.11.041058), Phys. Rev. X (2021).

## Linked Papers

- [[bombin-2006-color-codes]]
- [[ryananderson-2021-realization-real-time]]

## Evergreen context

- [[threshold-theorem]] — color codes are an alternative route to the same below-threshold scaling goal, but with a different overhead mix than the surface code.
- [[quantum-hardware]] — helpful umbrella when comparing whether a platform would rather pay for simpler decoding and layout regularity or for the transversal Clifford structure color codes offer.
- [[erasure-error-vs-pauli-error]] — useful when asking how much color-code performance depends on the assumed noise model instead of the abstract code family alone.
- [[noise-bias-and-asymmetric-error-channels]] — separates flagged-location information from the directional structure of the remaining Pauli channel, which can change which color-code decoder or lattice variant is actually competitive.

## Related Entries

- [[surface-code-logical-qubit]] — primary alternative topological QEC code
- [[transmon]] — physical qubit platform for superconducting color code implementations
- [[trapped-ion-qubit]] — physical qubit platform for Quantinuum demonstrations
