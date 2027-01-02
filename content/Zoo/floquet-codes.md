---
title: Floquet Codes
entry_type: encoding
technology_family: Codes
moc_facets: [Cross-Platform]
status: proposed
figure_reviewed: false
first_proposed_year: 2021
keywords:
- Floquet
- dynamical code
- honeycomb code
- measurement-based
- quantum error correction
- two-body measurements
influence_score: 0.78
last_updated: '2027-01-02'
generated_by: scibok-curation
extracted_by: manual
verified_by: scibok-manual-2026-03-21
figure_renderer: "nano-banana-2"
figure_model: "google/gemini-3.1-flash-image-preview"
figure_provenance: "Figures/floquet-codes-figure.provenance.json"
---

## Figure

> [!warning] Figure withdrawn pending correction
> Panel (b) schedules checks by Pauli type instead of edge number. Panel (c) incorrectly restores the outer logical string after three rounds.

## Description

A Floquet code uses a repeating measurement schedule to protect quantum information. In the Hastings–Haah honeycomb memory, the order matters: treating all the measured checks as a static subsystem code leaves **no logical qubits**. The ordered protocol on a torus protects two. [Honeycomb code, p. 2](https://arxiv.org/pdf/2107.02194#page=2)

## Measurement Cycle

Each edge carries **two labels**. Its direction $x,y,z$ selects the Pauli check $XX,YY,ZZ$, respectively. A separate number selects the measurement round. Color the hexagons 0, 1, 2 so adjacent faces have different colors. Give each edge the number missing from its two adjacent faces. In round $r$, measure all edges numbered $r\bmod 3$. Each qubit participates once per round. [Definition, p. 2](https://arxiv.org/pdf/2107.02194#page=2); [Fig. 1](https://arxiv.org/pdf/2107.02194#page=3)

For example, the edges around a face numbered 2 alternate between 0 and 1. Outcomes from those consecutive rounds determine its plaquette stabilizer. Measuring all $XX$ checks first, then all $YY$, then all $ZZ$ in this direction convention would instead reveal noncontractible loop operators and destroy the logical subspace. [Stabilizer updates, p. 4](https://arxiv.org/pdf/2107.02194#page=4); [Loop argument, p. 5](https://arxiv.org/pdf/2107.02194#page=5)

## Where the information lives

From round 3 onward, the latest checks and all plaquette stabilizers generate an instantaneous stabilizer code equivalent to a toric code under a bounded-depth circuit. With $F$ faces there are $2F$ physical qubits and $2F-2$ independent stabilizers. Logical information is available between rounds, not just at cycle boundaries. [Rank count, p. 5](https://arxiv.org/pdf/2107.02194#page=5); [Fig. 2](https://arxiv.org/pdf/2107.02194#page=6)

After three rounds the stabilizer group repeats up to signs, but an electric string becomes a magnetic string and vice versa. An outer logical operator returns after **six rounds** up to signs tracked from the measurement record. [Fig. 3 and discussion](https://arxiv.org/pdf/2107.02194#page=7); [Signs, p. 8](https://arxiv.org/pdf/2107.02194#page=8)

## Error correction and readout

The decoder looks for changes in inferred plaquette signs across time. Hastings and Haah argue for a positive threshold using matching in a specified error model. This does not supply a numerical circuit-level threshold for arbitrary hardware. A two-body parity measurement may itself require additional hardware. For destructive logical readout, the final measurement basis depends on the last round and the logical string being read. [Error model, p. 12](https://arxiv.org/pdf/2107.02194#page=12); [Matching, p. 13](https://arxiv.org/pdf/2107.02194#page=13); [Readout, p. 14](https://arxiv.org/pdf/2107.02194#page=14)

## Key Metrics

| Metric | Value | Notes | Fidelity reference |
|--------|-------|-------|--------------------|
| Check weight | 2 | Physical qubits per edge measurement | [Hastings and Haah, p. 2](https://arxiv.org/pdf/2107.02194#page=2) |
| Logical qubits | 2 | Steady state on a torus | [Rank, p. 5](https://arxiv.org/pdf/2107.02194#page=5) |
| Periods | 3 and 6 rounds | Schedule and outer logical operators, respectively, ignoring signs | [Dynamics, p. 7](https://arxiv.org/pdf/2107.02194#page=7) |

## References

### Original proposal
- M. B. Hastings and J. Haah, "Dynamically Generated Logical Qubits," [Quantum 5, 564 (2021)](https://doi.org/10.22331/q-2021-10-19-564) — [arXiv:2107.02194](https://arxiv.org/abs/2107.02194)

## Linked Papers

- [[hastings-2021-floquet]]

## Evergreen context

- [[threshold-theorem]] — Floquet codes are best understood as a different path to fault-tolerant scaling, trading static stabilizer structure for simpler repeated measurements.
- [[quantum-hardware]] — the main appeal is hardware-facing: two-body checks fit platforms that struggle with deeper ancilla-assisted stabilizer extraction.
- [[erasure-error-vs-pauli-error]] — useful when comparing decoder assumptions, because Floquet-code advantages shift noticeably with the underlying flagged-loss versus Pauli-dominated noise model.
- [[noise-bias-and-asymmetric-error-channels]] — adds the orthogonal question of whether the unflagged residual channel has a dominant Pauli direction that the measurement schedule and decoder should exploit.

## Related Entries

- [[surface-code-logical-qubit]] — Static topological code; Floquet codes can emulate its effective stabilizers
- [[color-code-logical-qubit]] — Alternative topological code with transversal gates
- [[qldpc-codes]] — compare check weight with the connectivity required to measure each check
