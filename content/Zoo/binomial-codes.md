---
title: Binomial Codes
entry_type: encoding
technology_family: Superconducting
status: demonstrated
figure_reviewed: false
first_proposed_year: 2016
keywords:
  - binomial
  - bosonic code
  - superconducting
  - fault-tolerant
  - quantum error correction
  - cavity QED
influence_score: 0.78
last_updated: '2027-01-01'
generated_by: scibok-curation
extracted_by: airtable-seed
verified_by: scibok-manual-2026-03-21
figure_renderer: "nano-banana-2"
figure_model: "google/gemini-3.1-flash-image-preview"
figure_provenance: "Figures/binomial-codes-figure.provenance.json"
---

## Figure

> [!warning] Figure withdrawn pending correction
> Panel (c) puts the meter on the cavity line instead of the ancilla. Panel (d) incorrectly treats cat and GKP codes as subfamilies of binomial codes.

## Description

**Binomial codes** are a family of bosonic quantum error-correcting codes that encode a logical qubit in weighted superpositions of Fock states of a single harmonic oscillator mode, typically a superconducting microwave cavity. The code words use Fock states spaced by $S+1$ with coefficients given by square roots of binomial coefficients, enabling exact correction of errors that are polynomial up to a specific degree in bosonic creation and annihilation operators.

The simplest binomial code protecting against single photon loss ($L=1$) encodes the logical qubit as:

$$|0_L\rangle = \frac{1}{\sqrt{2}}(|0\rangle + |4\rangle), \quad |1_L\rangle = |2\rangle$$

For up to $L$ losses, $G$ gains or dephasing powers through $\hat n^D$, choose $S=L+G$ and $N=\max(L,G,2D)$. The logical states use **even and odd indices on the same Fock ladder**, not two offset ladders. [Michael et al., Eqs. (6)–(7)](https://arxiv.org/pdf/1602.00008#page=4)

$$|W_\mu\rangle=2^{-N/2}\sum_{\substack{0\le p\le N+1\\p\bmod 2=\mu}}\sqrt{\binom{N+1}{p}}\,|(S+1)p\rangle,\qquad \mu=0,1.$$

## Hamiltonian

The code specifies a subspace, not a unique hardware Hamiltonian. For an oscillator with $\hat n=a^\dagger a$ and $H_0=\hbar\omega\hat n$, a photon-loss jump is proportional to $a$. For **every pair** of errors in the chosen set the Knill–Laflamme condition is

$$\langle W_\mu| E_j^\dagger E_k |W_\nu\rangle=C_{jk}\delta_{\mu\nu}.$$

Include the identity and the indicated positive powers of $a$, $a^\dagger$ and $\hat n$. Matching photon-number moments through order $N$ equalizes the diagonal terms. Measuring photon number modulo $S+1$ distinguishes the specified loss and gain shifts, but does not by itself detect dephasing. [Eq. (1)](https://arxiv.org/pdf/1602.00008#page=2); [Eqs. (6)–(8)](https://arxiv.org/pdf/1602.00008#page=4)

## Motivation

For the single-loss example, both words have mean photon number two. A loss gives

$$a|0_L\rangle=\sqrt{2}|3\rangle,\qquad a|1_L\rangle=\sqrt{2}|1\rangle.$$

The two amplitudes acquire the same factor. A parity measurement sees **odd** for either outcome without distinguishing the logical states. Recovery must coherently map the two odd states back to their respective codewords. Two losses can return even parity and escape detection. [Single-loss example, p. 3](https://arxiv.org/pdf/1602.00008#page=3)

## Experimental Status

Michael et al. proposed the code. Exact correction of the discrete set $\{I,a\}$ does not imply exact reversal of damping over a finite time or a measured lifetime beyond break-even. [Scope, p. 1](https://arxiv.org/pdf/1602.00008#page=1) See [[bosonic-qubit]] for the separate binomial-code experiment and [[cat-codes]] for coherent-state encodings.

## Key Metrics

| Metric | Value | Notes | Fidelity reference |
|--------|-------|-------|--------------------|
| Mean photon number | 2 | Both logical states, single-loss example | [Michael et al., Eq. (2)](https://arxiv.org/pdf/1602.00008#page=3) |
| Largest occupied Fock number | 4 | Before loss, not a hardware cutoff | [Michael et al., Eq. (2)](https://arxiv.org/pdf/1602.00008#page=3) |

## References

### Original proposal
- M. H. Michael, M. Silveri, R. T. Brierley, V. V. Albert, J. Salmilehto, L. Jiang, and S. M. Girvin, "New class of quantum error-correcting codes for a bosonic mode," [Phys. Rev. X **6**, 031006 (2016)](https://doi.org/10.1103/PhysRevX.6.031006) — [arXiv:1602.00008](https://arxiv.org/abs/1602.00008)

## Linked Papers

- [[michael-2016-binomial-codes]]

## Evergreen context

- [[bosonic-code-hierarchy]] — the comparison class for cat and GKP encodings
- [[dispersive-readout-mechanism]] — parity-based syndrome extraction in cavity-transmon realizations is the concrete readout layer that makes the code practical
- [[erasure-error-vs-pauli-error]] — useful when distinguishing loss-dominated oscillator channels from Pauli abstractions

## Related Entries

- [[cat-codes]] — related bosonic code using coherent state superpositions
- [[gkp-codes]] — related bosonic code using grid states in phase space
- [[circuit-qed]] — hardware platform for cavity-transmon implementation
- [[bosonic-qubit]] — parent category for bosonic encodings
- [[transmon]] — ancilla qubit used for binomial code state preparation and error syndrome extraction
