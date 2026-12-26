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
| Fixed in batch 3 (pictures and special cases)                                                 | 1,339    |
| Fixed in batch 5 (last leftovers)                                                             | 9        |
| Already right when looked at again                                                            | 214      |
| In a retired page, left alone                                                                 | 15       |
| In a protected ("pinned") paper, fixed in batch 8 or already right, see below                 | 218      |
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
| 7     | f6fd6d23aa | 6      |
| 8     | this one   | 350    |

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

## Protected papers

71 papers are pinned in `problem-editions.json` or `problem-consolidations.json`
and `AGENTS.md` says that Claude does not edit them. On 26 December the owner
lifted that rule for these 71 papers. 231 findings belonged to them: the 218 of
the table and 13 about pictures from the earlier Codex review.

- One reader looked at every page again and wrote the exact edit, a second one
  tried to refute it. 217 findings were corrected, 14 were already right.
- The readers' 97 extra remarks about these papers were checked in the same way:
  63 corrections, 34 needed nothing.
- 30 pictures were cut again from the originals and compared with the old ones,
  and 7 more for the next section.
- IAO 2014 theory, all four language versions: the precession chart now stands
  at problem 6, which needs it, and both charts are in the reference data on
  every page.
- Every text changed in the three main rounds (these papers and most of the next
  section) was read again against the page: 802 fields, no mistake in a changed
  place. Six fields come from Word files and were compared with the text of the
  file.
- Problem ids, numbers, order and language groups are unchanged. The stored
  hashes in `problem-editions.json`, `problem-consolidations.json`,
  `problem-companions.json` and `problem-media.json` were moved to the corrected
  files. The iGeo 2014 copy in `scripts/tests/fixtures/problem-media` is the
  corrected paper too.
- The requests to Codex in `AGENTS.md` about the four pinned papers are settled
  by this batch.

## Defects confirmed in September and October

The 2,248 defects in `docs/verification/*confirmed-defects.json` were compared
with the published files. 1,530 could not be settled by a text comparison, so
readers looked at them: 1,414 are repaired, 116 were still there (86 of them in
protected papers). Two readers checked these 116 and 25 places noticed on the
way at the page. 105 were corrected and 36 needed nothing; 65 more corrections
repair the same faults in sister papers. The one critical case is
ioaa-2015-team-competion-0731, table row 3: 37.18391917, not 37.183191917. Also
in batch 8:

- ioaa-2015-team-bg said that the archive has no solution. It has one, in
  English, and it is now shown.
- Two IAO 2016 papers got the complete bilingual data sheets.
- 13 IChO papers of 1968-1976 carried a work note ("65-408 remains unread") that
  was no longer true. It is removed.
- In 916 notes and picture descriptions written by the site, in 166 papers,
  words and numbers ran together ("pages7 and9"). Only spaces and two hyphens
  were added.

## Still open

- **Wording of the site's own notes.** About 1,000 visible notes and 2,300
  picture descriptions are written in working language ("native", "retained",
  "Original-reader source caveat"). They are correct but hard to read. Whether
  to rewrite or remove them is the owner's choice.

- **Misprints in the official solutions.** They are kept as printed. Those found
  in batch 4 are listed in
  [2026-12-26-source-slips.json](2026-12-26-source-slips.json). Whether readers
  should see a note is the owner's choice.
- **Unreadable.** Two signs in nof-2005-iii (photo of page 189).
- **No official solution exists** for mosa-x problems 143-158, iom-2019-blitz
  problem 48 and parts 1.1 and 3.1 of the NOF 2010 third round experiment. The
  pages say so.
