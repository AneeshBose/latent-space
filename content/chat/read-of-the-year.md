---
question: Read of the year?
category: reading
attachment: moe-routing
order: 10
draft: false
---

The [Ultimate MoE Training Handbook](https://huggingface.co/spaces/huggingface/moe-blogpost),
by Nouamane Tazi, Leandro von Werra, and Thomas Wolf. A book-length field manual on what scaling Mixture-of-Experts actually takes: the routing ablations, the all-to-all bottlenecks, the dead-expert forensics, and every silent cluster failure burned through across 800k GPU hours. Most MoE guides stop at the block diagram; this one stays until the grouped GEMMs saturate and the throughput stops bleeding.
