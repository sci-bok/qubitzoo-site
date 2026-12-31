---
title: "Fast, high-fidelity erasure detection of dual-rail qubits with symmetrically coupled readout"
authors: [Jimmy Shih-Chun Hung, Arbel Haim, Mouktik Raha, Gihwan Kim, Ziwen Huang, Ming-Han Chou, John Mitchell D’Ewart, Erik Davis, Anurag Mishra, Patricio Arrangoiz-Arriola, Amirhossein Khalajhedayati, David Hover, Fernando G. S. L. Brandão, Aashish A. Clerk, Alex Retzker, Harry Levine, Oskar Painter]
year: 2026
journal: "Physical Review X"
doi: 10.1103/54jp-hwdd
arxiv_id: '2604.16292'
type: reference
generated_by: scibok-deep-audit
last_updated: '2026-12-31'
---

Demonstrates hardware-efficient, symmetric dispersive readout of a transmon dual-rail qubit with fast single-shot and continuous erasure detection.

## Key Results
- The readout pulse lasted **384 ns**. The matched filter integrated the signal for **496 ns**, including resonator decay. The separation error was about 0.8%. [Pulse and filter, p. 13](https://arxiv.org/pdf/2604.16292#page=13); [classification, p. 5](https://arxiv.org/pdf/2604.16292#page=5)
- Interleaved randomized benchmarking used common checks every five Cliffords to reject flagged shots. The residual error on retained shots was $6.0(2)\times10^{-4}$ per check, while the erasure probability was $2.54(1)\times10^{-2}$ per check. Also rejecting shots flagged by the interleaved checks changed these to $5.4(2)\times10^{-4}$ and $3.12(1)\times10^{-2}$, respectively. [Fig. 2, p. 3](https://arxiv.org/pdf/2604.16292#page=3)
- A separate echo measurement gave induced dephasing of $2.2(3)\times10^{-4}$ per check. Subtracting half the bit-flip probability left **pure dephasing** of $8(3)\times10^{-5}$ per check. [Analysis, p. 5](https://arxiv.org/pdf/2604.16292#page=5)
- Over five days the median postselected error per 90° X rotation was $7.2\times10^{-5}$ with continuous monitoring versus $6.5\times10^{-5}$ with discrete checks. The erasure probability per gate rose from $1.8\times10^{-3}$ to $2.6\times10^{-3}$ with continuous monitoring. [Fig. 5, p. 8](https://arxiv.org/pdf/2604.16292#page=8)

## Links
- **Journal:** [Physical Review X](https://doi.org/10.1103/54jp-hwdd)
- **arXiv:** [2604.16292](https://arxiv.org/abs/2604.16292)

## Zoo Links
- [[erasure-qubit]]
- [[dual-rail-superconducting-qubit]]
- [[qubit-readout]]
