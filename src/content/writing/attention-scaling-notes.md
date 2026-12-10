---
title: "notes on scaled dot-product attention and why temperature matters"
subtitle: "placeholder deep dive demonstrating math equations, code blocks, tables, and footnotes"
date: 2026-12-02
category: "Deep Dives"
description: "A quick technical note showing KaTeX equations, syntax-highlighted code, and numbered citations."
---

This starter post shows how technical deep dives render on `biyury.me`—using the exact same static dark-mode canvas, with built-in support for LaTeX equations, code snippets, tables, and numbered references.

## The scaling factor

Given queries $Q \in \mathbb{R}^{n \times d_k}$, keys $K \in \mathbb{R}^{n \times d_k}$, and values $V \in \mathbb{R}^{n \times d_v}$, scaled dot-product attention is defined as:[^1]

$$
\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right) V
$$

Without dividing by $\sqrt{d_k}$, dot products grow in variance proportionally to $d_k$, pushing the softmax into regions with vanishingly small gradients.

### Minimal PyTorch check

```python
import math
import torch
import torch.nn.functional as F

def scaled_dot_product_attention(q: torch.Tensor, k: torch.Tensor, v: torch.Tensor) -> torch.Tensor:
    d_k = q.size(-1)
    scores = torch.matmul(q, k.transpose(-2, -1)) / math.sqrt(d_k)
    weights = F.softmax(scores, dim=-1)
    return torch.matmul(weights, v)
```

## Comparing regimes

| Scale factor | Logit variance | Softmax entropy |
| :--- | :--- | :--- |
| None ($1$) | $\mathcal{O}(d_k)$ | Collapses toward one-hot |
| $1 / \sqrt{d_k}$ | $\mathcal{O}(1)$ | Smooth, well-conditioned gradients |

[^1]: Ashish Vaswani et al., "Attention Is All You Need," *Advances in Neural Information Processing Systems* 30 (2017). https://arxiv.org/abs/1706.03762
