<p align="center"><img src="web/assets/fig/logo.png" alt="SniffQA" width="300"></p>

<h3 align="center">Smelling and Reasoning about Hidden Sources in Odor Mixtures</h3>

<p align="center">
<a href="https://likeliu.com/">Like Liu</a>,
<a href="https://github.com/shriram272">Shriram Damodaran</a>,
<a href="https://soumyaratnadebnath.github.io/">Soumyaratna Debnath</a>,
<a href="https://www.linkedin.com/in/jiayisun0416">Jiayi Sun</a>,
<a href="https://scholar.google.com/citations?hl=en&user=SReb2csAAAAJ">Lin Wang</a><sup>*</sup><br>
<a href="https://empactlab.github.io/EmPACT-Lab/">EmPACT Lab</a>, <a href="https://www.ntu.edu.sg/">Nanyang Technological University</a>, Singapore<br>
<sup>*</sup>Corresponding author
</p>

<p align="center"><a href="https://empactlab.github.io/SniffQA/"><b>Project page</b></a> · <a href="https://empactlab.github.io/SniffQA/#video">Video</a> · <a href="https://huggingface.co/datasets/Lozumi/SniffQA">Dataset</a> (soon) · Code: soon · <a href="data_sample/">Data sample</a> · <a href="https://huggingface.co/papers/2612.02438">Paper</a></p>

<p align="center"><a href="https://www.ntu.edu.sg/"><img src="web/brand/ntu.png" alt="Nanyang Technological University" height="44"></a>&nbsp;&nbsp;&nbsp;&nbsp;<a href="https://empactlab.github.io/EmPACT-Lab/"><img src="web/brand/empact.png" alt="EmPACT Lab" height="44"></a></p>

![Existing olfaction datasets ask what a sniff contains; SniffQA asks about sources that the image does not show; SniffTrace reads each sniff with the test stream.](web/assets/fig/fig1_teaser.png)

Smell reveals what sight misses. **SniffQA** is the first benchmark for question answering over vision, olfaction, and
language: 30K multiple-choice questions across 16 tasks on 4,596 marked images, each assigned real e-nose recordings of
111 food-odor mixtures. **SniffTrace** answers it by reading each sniff together with the unlabeled test stream and
reaches 86.3% with Qwen3.5-4B, 76.0% on unseen mixtures.

## Contents

| Path | Content |
|---|---|
| [`data_sample/`](data_sample/) | 16 test questions, one per task, in the format of the release: marked images, e-nose recordings, questions, keys and rationales |
| [`web/`](web/) | the [project page](https://empactlab.github.io/SniffQA/) |

## Data sample

Each line of `data_sample/questions.jsonl` is one question: its images (`images/`), the recording of every sniff
(`sniffs/`, a 25 s window at 10 Hz with four sensor channels), the question with its options, the key and the rationale
of the program that wrote it. The fields are described in [`data_sample/README.md`](data_sample/README.md).

## License

The dataset and its sample are under CC BY 4.0 for questions,
annotations and generated images, the MIT License for the SmellNet recordings; real photographs remain under the terms
of their sources.

## Citation

```bibtex
@article{liu2026sniffqa,
  title   = {SniffQA: Smelling and Reasoning about Hidden Sources in Odor Mixtures},
  author  = {Liu, Like and Damodaran, Shriram and Debnath, Soumyaratna and Sun, Jiayi and Wang, Lin},
  journal = {arXiv preprint arXiv:2612.02438},
  year    = {2026}
}
```
