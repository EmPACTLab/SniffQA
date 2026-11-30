# SniffQA: a sample of the dataset

This folder holds 16 test questions of SniffQA, one per task: the 16 example questions shown in Sec. A.3 of the
paper's appendix, in the format in which the dataset will be released.

| File | Content |
|---|---|
| `questions.jsonl` | one question per line (fields below) |
| `images/` | the marked image or images of each question, as a model receives them (`<task>.jpg`, or `<task>_A.jpg` ... in the order of the question) |
| `sniffs/` | the e-nose recording of every sniff: a 25 s window at 10 Hz, columns `time_s` and the four sensor channels (NO2, C2H5CH, VOC, CO) |
| `system_prompt.txt` | the system prompt of the oracle-nose protocol (Sec. A.2 of the appendix) |

## Fields of a question

- `id`: the task code; `task`, `ability`, `level`: the task, its ability and its level (Tab. S1).
- `image_source`: generated scene, real photograph, or real photograph with a labeled edit.
- `mixture`: whether the mixtures of the sniffs are seen in training.
- `images`: the image files, in the order in which the question refers to them (Image A, B, ...).
- `sniffs`: per sniff, the recording file, its true composition (odorant: share of the mixture; a model sees it only under
  the oracle-nose protocol, never under the e-nose protocol), and the SmellNet recording and window it was cut from.
- `question`: the user turn as a model reads it, with the options and the answer instruction.
- `options`, `answer`, `answer_text`: the options, the letter of the key and its text.
- `rationale`: the reasoning of the task program that wrote the question.

## Sources

The sniffs are windows of recordings of SmellNet (MIT license). The generated scenes were rendered for SniffQA. The real
photographs come from the web; the release will reference each of them by its source URL. Questions, options, keys and rationales are written by programs.
