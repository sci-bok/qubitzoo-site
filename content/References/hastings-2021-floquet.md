---
title: Dynamically Generated Logical Qubits
authors: [M. B. Hastings, J. Haah]
year: 2021
journal: Quantum
doi: 10.22331/q-2021-10-19-564
arxiv_id: '2107.02194'
type: reference
generated_by: scibok-curation
last_updated: '2027-01-02'
---
Each edge carries **two labels**. Its direction $x,y,z$ selects the Pauli check $XX,YY,ZZ$, respectively. A separate number selects the measurement round. Color the hexagons 0, 1, 2 so adjacent faces have different colors. Give each edge the number missing from its two adjacent faces. In round $r$, measure all edges numbered $r\bmod 3$. Each qubit participates once per round. [Definition, p. 2](https://arxiv.org/pdf/2107.02194#page=2); [Fig. 1](https://arxiv.org/pdf/2107.02194#page=3)

## Key Results
After three rounds the stabilizer group repeats up to signs, but an electric string becomes a magnetic string and vice versa. An outer logical operator returns after **six rounds** up to signs tracked from the measurement record. [Fig. 3 and discussion](https://arxiv.org/pdf/2107.02194#page=7); [Signs, p. 8](https://arxiv.org/pdf/2107.02194#page=8)

In the direction-based convention, grouping checks by Pauli rather than round number would measure long loops and destroy the encoding. [Discussion, p. 5](https://arxiv.org/pdf/2107.02194#page=5)

## Links
- **Journal:** [Quantum](https://doi.org/10.22331/q-2021-10-19-564)
- **arXiv:** [2107.02194](https://arxiv.org/abs/2107.02194)

## Zoo Links
- [[floquet-codes]]
- [[surface-code-logical-qubit]]
