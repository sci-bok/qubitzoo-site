---
title: Machine-learning decoders for fusion-based quantum computing in real time
authors:
- Daniel Barter
- Jacob C. Bridgeman
- Chris Dawson
- Terry Farrelly
- Shane Fleming
- Mercedes Gimeno-Segovia
- Paul Hartke
- Timothy Hein
- Sean Howell
- Gregory Hyegang Jun
- Siddhartha Kamalakara
- Yehua Liu
- Jose M. Monsalve Diaz
- Eddie Richter
- Sam Roberts
year: 2026
journal: arXiv preprint
doi: null
arxiv_id: '2611.13630'
language: en
date_ingested: '2026-12-23'
verification_status: verified
influence_score: 0.68
novelty_flag: incremental
extracted_by: claude-code
verified_by: codex
disputes: 0
generated_by: pipeline-v1
---

Surface Code is a codes encoding approach for quantum computing hardware. Source: latex text.

## Abstract
Fault-tolerant quantum computation requires decoders that combine accuracy, throughput, low latency, and scalability to large numbers of physical qubits. In photonic fusion-based architectures, erasures from photon loss and probabilistic fusion measurements are a dominant error mechanism, motivating decoders that remain accurate at high erasure rates. We introduce PRISM, a transformer-based machine-learning decoder designed to exploit the known locations of erasures in protocols subject to both Pauli and erasure errors. We benchmark PRISM across a wide range of fault-tolerant protocols based on surface codes, color codes, and quantum low-density parity-check codes, with distances up to 24. Across these benchmarks, PRISM matches the logical error rates of integer-programming-based decoders while being significantly faster, including at error rates up to 50% of threshold. We further optimize the decoder and its real-time hardware implementation to reduce latency while maintaining accuracy. Our optimized implementation on an AMD VP1902 FPGA can decode logical blocks of distance 8 in both space and time, demonstrating a latency of 6.59 microseconds and an amortized decoding time of 1.56 microseconds per logical block is possible. These results show that machine-learning decoding can provide accurate, low-latency inference for erasure-dominated fault-tolerant quantum architectures.

## Key Findings


## Links
- **arXiv:** [2611.13630](https://arxiv.org/abs/2611.13630)

## Verification Report
Verification status: **verified**.
Disputes resolved: **0**.
Citation count snapshot (Semantic Scholar): **0**.
Ingestion source: **latex**.
Text truncated: **no**.
