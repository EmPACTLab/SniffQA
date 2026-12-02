<h2 align="center"><img src="web/assets/fig/logo.png" alt="SniffQA" height="52"><br>SniffQA: Smelling and Reasoning about Hidden Sources in Odor Mixtures</h2>

<div align="center">

_**[Like Liu](https://likeliu.com/), [Shriram Damodaran](https://github.com/shriram272), [Soumyaratna Debnath](https://soumyaratnadebnath.github.io/), [Jiayi Sun](https://www.linkedin.com/in/jiayisun0416), [Lin Wang](https://scholar.google.com/citations?hl=en&user=SReb2csAAAAJ)<sup>*</sup>**_
<br><br>
<sup>*</sup>Corresponding author
<br>
[EmPACT Lab](https://empactlab.github.io/EmPACT-Lab/), [Nanyang Technological University](https://www.ntu.edu.sg/), Singapore

<h5 align="center">If you like our project, please give us a star ⭐ on GitHub and an upvote on the <a href="https://huggingface.co/papers/2612.02438">paper page</a>.</h5>

<a href="https://huggingface.co/papers/2612.02438"><img src="https://img.shields.io/badge/Paper-Hugging%20Face-FFD21E?logo=huggingface&logoColor=black" alt="Paper"></a> &nbsp;
<a href="https://arxiv.org/abs/2612.02438"><img src="https://img.shields.io/badge/arXiv-2612.02438-b31b1b.svg" alt="arXiv"></a> &nbsp;
<a href="https://empactlab.github.io/SniffQA/"><img src="https://img.shields.io/badge/Project-Page-Green" alt="Project"></a> &nbsp;
<a href="https://empactlab.github.io/SniffQA/#video"><img src="https://img.shields.io/badge/Video-6%20min-1f5aa6" alt="Video"></a> &nbsp;
<a href="https://huggingface.co/datasets/Lozumi/SniffQA"><img src="https://img.shields.io/badge/Dataset-coming%20soon-lightgrey?logo=huggingface&logoColor=black" alt="Dataset"></a> &nbsp;
<a href="data_sample/"><img src="https://img.shields.io/badge/Data%20sample-16%20questions-1f5aa6" alt="Data sample"></a>

</div>

<p align="center"><img src="assets/cover.jpg" alt="SniffQA at a glance: an example question, the 16 tasks in five abilities, test images, the twelve food odorants, and the numbers of the benchmark" width="100%"></p>

## Abstract

Smell often reveals what sight misses, such as fruit sealed in a bag, and electronic noses (e-noses) now let machines
record odors. However, olfactory reasoning lacks benchmarks: existing olfaction datasets focus on odor classification or
retrieval, and multimodal benchmarks omit olfaction. To this end, we introduce **SniffQA**, to our knowledge the first
benchmark for vision–olfaction–language (VOL) question answering, with 30K questions across 16 tasks on 4,596 images,
each assigned real e-nose recordings of 111 food-odor mixtures. We fix the smell of each image before writing its
questions, which controls which sources are hidden and makes both vision and olfaction necessary. We further provide
challenging evaluation settings, including held-out mixtures and a corruption set (e.g., darkness, haze, and occlusion),
with human review and refinement. Based on SniffQA, we propose a novel bio-inspired approach, **SniffTrace**, for the
perception bottleneck: existing e-nose encoders identify the exact odorants of fewer than 7% of sniffs from unseen
mixtures. It builds on a key observation: the odorants of an ambiguous sniff can be inferred from the other sniffs of
its food batch. Odor Belief Field (OBF) first pools unlabeled sniffs that share an odorant set with a hierarchical
Dirichlet model and identifies each group from its images; a familiarity gate separates known from new batches, and an
associative context captures cross-batch relations. Cortical Olfactory Reasoning (COR) then answers from the odor
belief, its uncertainty, and the image. Extensive experiments show that SniffTrace achieves 86.3% accuracy with
Qwen3.5-4B, 12.1 points above the best per-question model, and 76.0% on unseen mixtures, 15.2 points above the strongest
baseline.

<p align="center"><img src="assets/teaser.png" alt="Existing olfaction datasets ask what a sniff contains; SniffQA asks about sources that the image does not show; SniffTrace reads each sniff with the test stream." width="100%"></p>

## 🔥 Update

- __[2026.12.02]__: Data sample released on the [Hugging Face Hub](https://huggingface.co/datasets/Lozumi/SniffQA).
- __[2026.12.01]__: Paper released on arXiv.
- __[2026.11.30]__: Project page, video, and data sample released.

## 🧰 TODO

- [x] Release paper.
- [x] Release project page and video.
- [x] Release data sample.
- [ ] Release dataset.
- [ ] Release code.

## 📊 Dataset

SniffQA holds 30K multiple-choice questions across 16 tasks in five abilities (grounding, comparison, beyond-view
reasoning, knowledge, embodied decision) on 4,596 marked images: generated scenes and real photographs. Every image is
assigned real e-nose recordings of a mixture of twelve food odorants, and the test split includes mixtures never seen in
training and a corruption set (darkness, haze, occlusion).

A sample of 16 test questions, one per task, is in [`data_sample/`](data_sample/) and on the [Hugging Face Hub](https://huggingface.co/datasets/Lozumi/SniffQA). Each line of
`data_sample/questions.jsonl` is one question: its images (`images/`), the recording of every sniff (`sniffs/`, a 25 s
window at 10 Hz with four sensor channels), the question with its options, the key and the rationale of the program that
wrote it. The fields are described in [`data_sample/README.md`](data_sample/README.md).

## 📁 Contents

| Path | Content |
|---|---|
| [`data_sample/`](data_sample/) | 16 test questions, one per task, in the format of the release: marked images, e-nose recordings, questions, keys and rationales |
| [`web/`](web/) | the [project page](https://empactlab.github.io/SniffQA/) |

## 📜 License

The dataset and its sample are under CC BY 4.0 for questions,
annotations and generated images, the MIT License for the SmellNet recordings; real photographs remain under the terms
of their sources.

## 📝 Citation

Please consider citing our paper if our work is useful.

```bibtex
@misc{liu2026sniffqa,
      title={SniffQA: Smelling and Reasoning about Hidden Sources in Odor Mixtures},
      author={Like Liu and Shriram Damodaran and Soumyaratna Debnath and Jiayi Sun and Lin Wang},
      year={2026},
      eprint={2612.02438},
      archivePrefix={arXiv},
      primaryClass={cs.CV},
      url={https://arxiv.org/abs/2612.02438},
}
```

## 📪 Contact

For any question, feel free to open an [issue](https://github.com/EmPACTLab/SniffQA/issues).
