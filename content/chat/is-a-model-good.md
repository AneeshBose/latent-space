---
question: How do you know a model is actually good?
category: evals
order: 5
draft: false
---

Keep calm and eval. At Microsoft I built a Copilot for Microsoft sellers and had a tough time 
figuring out evals for my RAG pipeline - without one you can't call a model or a retrieval better. 
You just believe it, which is worse. Enterprise solutions lead to customer trust and can't be evaluated by vibes.

"Good" is many numbers, not one: perplexity for the model's uncertainty, downstream
performance for the thing you actually care about. Recall@k, MRR, NDCG for ranking systems help. 
Underperforming? Nine times out of ten it's the data, not the architecture. 
Picking the right metric is most of the work. Attention is cute, but evaluation is all you
need.
