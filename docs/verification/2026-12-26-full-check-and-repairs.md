# Full check of all published papers and its repairs, December 2026 (Claude)

All 2,816 published papers were read against the original pages, by one reader
and one refuting reader per paper. 6,333 findings in 1,725 papers were
confirmed. On 26 December the owner asked for all of them to be fixed and
published.

## What happened to the 6,333 findings

| Result                                                                                        | Findings |
| --------------------------------------------------------------------------------------------- | -------- |
| Fixed in batch 1 (critical and major ones first)                                              | 2,554    |
| Fixed in batch 2 (small text corrections)                                                     | 1,983    |
| Fixed in batch 3 (pictures and special cases)                                                 | 1,336    |
| Fixed in batch 5 (last leftovers)                                                             | 9        |
| Already right when looked at again                                                            | 213      |
| In a retired page, left alone                                                                 | 15       |
| In a protected ("pinned") paper, not touched, see below                                       | 218      |
| Question for the owner                                                                        | 4        |
| Left out on purpose (a holiday greeting in vsoa-ru-2021-camp-q21s2t, not part of any problem) | 1        |

Batch 4 is extra: 292 official solutions with 167 pictures for 28 papers whose
pages said that no solutions exist, although the archive has them. One reader
transcribed them from the page images and a second one checked them.

| Batch | Commit     | Papers |
| ----- | ---------- | ------ |
| 1     | d73bcf51b4 | 469    |
| 2     | 1a054a5b27 | 929    |
| 3     | 91a87a517d | 607    |
| 4     | 67a1fc6f82 | 28     |
| 5     | 4125f53619 | 10     |
| 6     | 1869a6b467 | 67     |
| 7     | this one   | 6      |

## How the repairs were checked

- Every edit replaces an exact old text; an edit whose old text was not found
  was looked at by hand.
- Every new picture was looked at next to its page before upload. Old picture
  files stay in the store.
- Batch 3 was read again against the pages before it was pushed: nine small
  wording slips, corrected before publishing. Batches 1 and 2 were pushed after
  a check of samples only. The sample of batch 1 showed one wrong sign and some
  wrong "incomplete solution" warnings, corrected in batch 3.
- Because of that, all remaining changed texts of batches 1 and 2 (4,713) were
  read again against the pages after publishing. Two of them were wrong: five
  printed capital Deltas had been removed in icho-1992-theory (6.2) and
  icho-1998-theory-volume2-tasks-1-3 (3.13). About 110 small remarks came up as
  well. Batch 6 corrects them.
- Before each push: schema, source coverage, navigation, language editions,
  generator, unit and page tests.
- After each push: workflows, deploy commit, Vercel, and a sample of changed
  pages compared with the live site.

## Page images without capital Deltas

`pdftoppm` on the Mac draws the letter Delta of the font Symbol as a blank, and
bold and italic as plain text, when a PDF does not contain its fonts. That is
how the five Deltas were lost. For such PDFs use another renderer (MuPDF) or
check the text layer.

All 4,416 source PDFs were then tested page by page: Delta is the only symbol
that goes missing. 73 papers have such pages (IChO, BelPhO and a few others).
Two readers each compared all 1,745 places with the published text: apart from
the five, the signs were there. Three terms missing in formulas and two notation
slips were found on the way and are corrected in batch 6. Batch 7 removes or
corrects six remarks of the site about these signs, four of which readers could
see. Of 20 places where bold or italic had been removed, one was wrong
(icho-1999-theory, "Cya").

## Still open

- **Protected papers.** 218 findings, about 200 of them still open, in 71 papers
  pinned in `problem-editions.json` or `problem-consolidations.json`. None of
  the open ones is critical and one is major (iao-2014-theory-alpha: the
  precession chart stands at problem 1, but problem 6 needs it). `AGENTS.md`
  says that Claude does not edit these papers, so the owner has to decide.
- **Misprints in the official solutions.** They are kept as printed. Those found
  in batch 4 are listed in
  [2026-12-26-source-slips.json](2026-12-26-source-slips.json). Whether readers
  should see a note is the owner's choice.
- **Unreadable.** Two signs in nof-2005-iii (photo of page 189).
- **No official solution exists** for mosa-x problems 143-158, iom-2019-blitz
  problem 48 and parts 1.1 and 3.1 of the NOF 2010 third round experiment. The
  pages say so.
