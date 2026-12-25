// Links to separate event materials for a published paper. These files are
// available to readers; they did not form part of its transcription receipt.
const resourcesByPaper = {
  'igeo-2016-theory-written-response-test-question-and-answer-book': {
    questionFile:
      'География/iGeo/2016/WRT/WRITTEN RESPONSE TEST QUESTION AND ANSWER BOOK _2016iGeo.pdf',
    originalCaveat: undefined,
    resources: [
      {
        problemId:
          'igeo-2016-theory-written-response-test-question-and-answer-book-p1',
        label: 'Resource booklet, p. 3 (Figure A1)',
        archiveKey:
          'География/iGeo/2016/WRT/WRITTEN RESPONSE TEST RESOURCE BOOK_2016iGeo.pdf',
      },
      {
        problemId:
          'igeo-2016-theory-written-response-test-question-and-answer-book-p3',
        label: 'Resource booklet, pp. 4–5 (Figures C1–C3)',
        archiveKey:
          'География/iGeo/2016/WRT/WRITTEN RESPONSE TEST RESOURCE BOOK_2016iGeo.pdf',
      },
      {
        problemId:
          'igeo-2016-theory-written-response-test-question-and-answer-book-p4',
        label: 'Resource booklet, pp. 6–8 (Figures D1–D3)',
        archiveKey:
          'География/iGeo/2016/WRT/WRITTEN RESPONSE TEST RESOURCE BOOK_2016iGeo.pdf',
      },
      {
        problemId:
          'igeo-2016-theory-written-response-test-question-and-answer-book-p5',
        label: 'Resource booklet, p. 9 (Tables E1 and E2)',
        archiveKey:
          'География/iGeo/2016/WRT/WRITTEN RESPONSE TEST RESOURCE BOOK_2016iGeo.pdf',
      },
      {
        problemId:
          'igeo-2016-theory-written-response-test-question-and-answer-book-p6',
        label: 'Resource booklet, pp. 10–11 (Figures F1 and F2)',
        archiveKey:
          'География/iGeo/2016/WRT/WRITTEN RESPONSE TEST RESOURCE BOOK_2016iGeo.pdf',
      },
    ],
  },
  'apao-2014-practical-pract': {
    questionFile:
      'Астрономия/Състезания/Други/Азиатска/2014/Практически/pract.pdf',
    originalCaveat: undefined,
    resources: [
      {
        problemId: 'apao-2014-practical-pract-p7',
        label: 'Таблицы 1 и 2. Эфемериды Солнца и числа Вольфа',
        archiveKey:
          'Астрономия/Състезания/Други/Азиатска/2014/Практически/practdata1.pdf',
      },
      {
        problemId: 'apao-2014-practical-pract-p8',
        label: 'Эфемериды Солнца и график уравнения времени',
        archiveKey:
          'Астрономия/Състезания/Други/Азиатска/2014/Практически/practdata1.pdf',
      },
      {
        problemId: 'apao-2014-practical-pract-p8',
        label: 'Фотография горизонта для построения аналеммы',
        archiveKey:
          'Астрономия/Състезания/Други/Азиатска/2014/Практически/practdata2.pdf',
      },
    ],
  },
  'apao-2014-theory-alpha': {
    questionFile:
      'Астрономия/Състезания/Други/Азиатска/2014/Теоретичен/alphatheo.pdf',
    originalCaveat: 'The archive has no official solutions for this paper.',
    get remainingNote() {
      return this.originalCaveat;
    },
    resources: [
      {
        label: 'Data sheet 1 (planetary data, observing sites and Orion chart)',
        archiveKey: 'Астрономия/Състезания/Други/Азиатска/2014/Данни/data1.pdf',
      },
      {
        label: 'Data sheet 2 (constants and formulae)',
        archiveKey: 'Астрономия/Състезания/Други/Азиатска/2014/Данни/data2.pdf',
      },
    ],
  },
  'ioaa-2025-observational-nabl-maps': {
    questionFile:
      'Астрономия/Състезания/IOAA/2025/Observational/Sky Map/Observation-SkyMap-Questions.pdf',
    originalCaveat: undefined,
    resources: [
      {
        problemId: 'ioaa-2025-observational-nabl-maps-p1',
        label: 'Map-OM01 (unmarked sky map)',
        archiveKey:
          'Астрономия/Състезания/IOAA/2025/Observational/Sky Map/Map-OM01.pdf',
      },
      {
        problemId: 'ioaa-2025-observational-nabl-maps-p2',
        label: 'Map-OM02 (reference grid)',
        archiveKey:
          'Астрономия/Състезания/IOAA/2025/Observational/Sky Map/Map-OM02.pdf',
      },
      {
        problemId: 'ioaa-2025-observational-nabl-maps-p3',
        label: 'Summary Answersheet, p. 5 (blank grid for OM03.2)',
        archiveKey:
          'Астрономия/Състезания/IOAA/2025/Observational/Sky Map/Observation-SkyMap-Summary-Answersheet.pdf',
      },
    ],
  },
  'ioaa-2025-team-group-questions': {
    questionFile:
      'Астрономия/Състезания/IOAA/2025/Team Competition/Group-Questions.pdf',
    originalCaveat: undefined,
    resources: [
      {
        problemId: 'ioaa-2025-team-group-questions-p1',
        label: 'Group write-up (observing procedure and equations)',
        archiveKey:
          'Астрономия/Състезания/IOAA/2025/Team Competition/Group-Write-Up.pdf',
      },
      {
        problemId: 'ioaa-2025-team-group-questions-p1',
        label:
          'Summary Answersheet (longitude table on p. 1 and mass graph on p. 4)',
        archiveKey:
          'Астрономия/Състезания/IOAA/2025/Team Competition/Group-Summary-Answersheet.pdf',
      },
    ],
  },
  'ipho-1999-theory-3': {
    questionFile: 'Физика/Състезания/IPhO/1991_2000/1999/Theory/3.pdf',
    originalCaveat: undefined,
    resources: [
      {
        problemId: 'ipho-1999-theory-3-p3',
        label: 'Physical constants and general data (Problem 1 booklet, p. 5)',
        archiveKey: 'Физика/Състезания/IPhO/1991_2000/1999/Theory/1.pdf',
      },
    ],
  },

  'igeo-2010-mmt-question': {
    questionFile: 'География/iGeo/2010/MMT/2010iGeo_MMT_question.pdf',
    originalCaveat:
      'The official answer sheet supplies letters only. The six movie-dependent questions retain original stills, icons and printed references; native movie files and soundtracks are unavailable in the original archive packet and have not been read. Historical source wording and official codes are retained without re-solving.',
    problemIds: ['igeo-2010-mmt-question-p35', 'igeo-2010-mmt-question-p39'],
    remainingNote:
      'The official answer sheet supplies letters only. The six movie-dependent questions retain original stills, icons and printed references; native movie files and soundtracks are unavailable in the original archive packet and have not been read. Historical source wording and official codes are retained without re-solving. The linked footage matches the archived still. The exact competition edit and audio remain unavailable.',
    resources: [
      {
        problemId: 'igeo-2010-mmt-question-p35',
        label: 'Animation from NASA’s Scientific Visualization Studio',
        url: 'https://svs.gsfc.nasa.gov/3658/',
      },
      {
        problemId: 'igeo-2010-mmt-question-p39',
        label: 'Maierato footage (CNR–IRPI archive, FLV download)',
        url: 'https://geomorphology.irpi.cnr.it/videos-photos/videos/maierato-landslide/at_download/file',
      },
    ],
  },
  'igeo-2016-mmtest': {
    questionFile: 'География/iGeo/2016/MMT/2016MMtest.pdf',
    originalCaveat:
      'Native red highlights supply the answer letters, without worked explanations. Four movie-dependent questions retain full original slides/posters/icons; movie sequences and soundtracks are absent from the obtained archive packet and have not been read. Q38 choices C/D and red C are recovered from exact original PDF objects beneath its source-authored map overlap; the complete unmodified page is preserved.',
    problemIds: ['igeo-2016-mmtest-p9'],
    remainingNote:
      'Native red highlights supply the answer letters, without worked explanations. Four movie-dependent questions retain full original slides/posters/icons; movie sequences and soundtracks are absent from the obtained archive packet and have not been read. Q38 choices C/D and red C are recovered from exact original PDF objects beneath its source-authored map overlap; the complete unmodified page is preserved. The linked footage matches the archived still. The exact competition edit and audio remain unavailable.',
    resources: [
      {
        problemId: 'igeo-2016-mmtest-p9',
        label: 'Andrés Tarté’s chart animation (YouTube)',
        url: 'https://www.youtube.com/watch?v=WX89TlVyMh8',
      },
    ],
  },
  'ioaa-2014-observational-nabl-skychart': {
    questionFile:
      'Астрономия/Състезания/IOAA/2014/Observational/Sky Chart/Observational_skychart.docx',
    originalCaveat:
      'The separate examination sky-map sheet and referenced Table 1 are absent from the archived question and key documents. The uncropped embedded example image is preserved as original source material, but is not identified as the missing examination map. The key supplies marking criteria but no completed marked sky maps.',
    remainingNote:
      'The question includes an uncropped example of how to mark the sky map. The separate examination map remains unavailable. The key gives the scoring criteria. Completed marked maps remain unavailable.',
    resources: [
      {
        label: 'Table 1 – Constellation abbreviations (IOAA 2014)',
        url: 'https://web.archive.org/web/20140817021037id_/http://www.ioaa2014.ro/wp-content/uploads/2014/08/Table-1.pdf',
      },
    ],
  },
  'igeo-2006-mmtquestions-doc': {
    questionFile: 'География/iGeo/2006/MMT/2006MMTquestions.doc',
    originalCaveat:
      'Most questions refer to photographs, maps, tables and a movie shown on PowerPoint slides during the test; the slides are not in the archive. Only the Google Earth image of question 11 and the three climate graphs of question 28 are printed in the question paper.',
    remainingNote:
      'The slide PDF includes the photographs, maps, and tables for the multimedia test. For question 30 it shows a still image. The 20-second movie is unavailable.',
    resources: [
      {
        label: 'Multimedia test slides (PDF)',
        archiveKey: 'География/iGeo/2006/MMT/2006MMTpictures.pdf',
      },
    ],
  },
  'igeo-2006-theory-questions-doc': {
    questionFile: 'География/iGeo/2006/WRT/2006IGEOQuestions.doc',
    originalCaveat:
      'The Sources booklet and the worksheets (1–4) referred to in the questions and in the marking scheme are not part of this archive file.',
    resources: [
      {
        label: 'Sources booklet',
        archiveKey: 'География/iGeo/2006/WRT/2006IGEOSources.doc',
      },
      {
        label: 'Worksheet 1 – Satellite image',
        archiveKey: 'География/iGeo/2006/WRT/2006Worksheet1Satelliteimage.doc',
      },
      {
        label: 'Worksheet 2 – Africa',
        archiveKey: 'География/iGeo/2006/WRT/2006Worksheet2Africa.doc',
      },
      {
        label: 'Worksheet 3 – Volcano Merapi',
        archiveKey: 'География/iGeo/2006/WRT/2006Worksheet3MerapiVolcano.doc',
      },
      {
        label: 'Worksheet 4 – Fresh water in the Middle East',
        archiveKey:
          'География/iGeo/2006/WRT/2006Worksheet4FreshWaterintheMiddleEast.doc',
      },
    ],
  },
  'igeo-2008-theory-assignments': {
    questionFile: 'География/iGeo/2008/WRT/2008Assignments.pdf',
    originalCaveat:
      'The questions refer to a separate sources booklet (maps, figures, photographs, tables) and to worksheets 1 and 2; these are not in the archive, so the source material is not reproduced here.',
    resources: [
      {
        label: 'Written Response Test sources (iGeo)',
        url: 'https://geoolympiad.org/wp-content/uploads/2025/04/2008iGeo_Sources_WRT.pdf',
      },
      {
        label: 'Worksheet 1 – International tourism',
        archiveKey: 'География/iGeo/2008/WRT/2008Worksheet1.pdf',
      },
      {
        label: 'Worksheet 2 – Climate and climate change',
        archiveKey: 'География/iGeo/2008/WRT/2008Worksheet2.pdf',
      },
    ],
  },
  'igeo-2010-theory-wrt-question': {
    questionFile: 'География/iGeo/2010/WRT/2010iGeo_WRT_question.pdf',
    answerNotes: {
      'igeo-2010-theory-wrt-question-p6': {
        original:
          'Values as printed in the marking scheme; the Source 1 discharge table is not in the archive.',
        replacement: 'Values as printed in the marking scheme.',
      },
    },
    originalCaveat:
      'The questions refer to a separate Sources booklet (the Section I article, the Section II discharge table, the Section III population pyramids and tables, the Section IV and V photos and satellite image, the Section VI photos). That booklet is not in the archive, so several questions cannot be answered from this page alone.',
    resources: [
      {
        label: 'Written Response Test sources',
        archiveKey: 'География/iGeo/2010/WRT/2010iGeo_WRT_sources.pdf',
      },
    ],
  },
  'ipho-1999-experiment-exp': {
    questionFile: 'Физика/Състезания/IPhO/1991_2000/1999/Experiment/exp.pdf',
    originalCaveat:
      'И двете архивни копия съдържат 7 страници условие и 7 страници официално решение. На първата страница на условието е посочен комплект от 11 страници, включващ бланките за отговор. Четирите бланки липсват в двете английски архивни копия. Официалният италиански вариант съдържа четирите бланки за същия експеримент. Те са номерирани 1–4 и се намират на страници 8–12 от преобразувания в PDF италиански източник; страница 13 повтаря само заглавната част на последната бланка. Всичките осем задачи и наличното решение са запазени в една обща задача. В таблицата към задачи 5–6 оригиналът отпечатва единица N·µm, а фигура 8 използва N·mm; и двете означения са запазени. Числените резултати в решението са от предварителен пробен опит и са дадени само като ориентир.',
    get remainingNote() {
      return this.originalCaveat;
    },
    resources: [
      {
        label: 'Бланки за отговор на португалски (PDF, стр. 8–11)',
        url: 'https://olimpiadas.spf.pt/docs/1999/pratica_ipho.pdf#page=8',
      },
      {
        label: 'Бланки за отговор на италиански (SPESTU_I.rtf в ZIP)',
        url: 'https://www.olifis.it/problemi/xxxipho2.zip',
      },
    ],
  },
  'igeo-2012-theory-wrtqanda': {
    questionFile: 'География/iGeo/2012/WRT/2012WRTQandA.pdf',
    originalCaveat:
      "The Source Booklet (Sources A1–F1) referred to in the questions is not part of this paper's files; only the copies of Source B1 Maps A and B and Sources E1 and E3 printed in the answer booklet are reproduced.",
    remainingNote:
      'Only Source B1 Maps A and B and Sources E1 and E3 also appear in the answer booklet.',
    resources: [
      {
        label: 'Written Response Test source booklet (A1–F1)',
        archiveKey: 'География/iGeo/2012/WRT/2012WRTSources.pdf',
      },
    ],
  },
  'igeo-2016-experiment-fw2test': {
    questionFile: 'География/iGeo/2016/FWE/2016FW2test.pdf',
    originalCaveat:
      'The archive holds no marking scheme for this Part 2 test: the solutions file filed with it is the marking scheme of Field Work Exercise 1 – Part 1, a different set of tasks. The resource booklet and the sketch map (Fig. 1) referred to in the tasks are not part of this file.',
    remainingNote:
      "The Part 2 marking scheme and the separate sketch map for the annotation task remain unavailable. The archive's marking scheme is for Fieldwork Exercise 1.",
    unrelatedKey: 'География/iGeo/2016/FWE/2016FW1marking.pdf',
    resources: [
      {
        label: 'Fieldwork Exercise 2 resource booklet',
        archiveKey: 'География/iGeo/2016/FWE/2016FW2resourcebooklet.pdf',
      },
    ],
  },
  'igeo-2017-experiment-fieldwork-2': {
    questionFile: 'География/iGeo/2017/FWE/2/FIELDWORK 2.pdf',
    originalCaveat:
      'The tasks refer to Table 1 and Maps 4, 5 and 6 of a separate Resource Booklet, which is not part of this document.',
    resources: [
      {
        label: 'Fieldwork Exercise 2 resource booklet (Maps 4–6 and Table 1)',
        archiveKey: 'География/iGeo/2017/FWE/2/FIELDWORK Resource booklet.pdf',
      },
    ],
  },
  'ioaa-2021-observational-nabl-solar-physics': {
    questionFile:
      'Астрономия/Състезания/IOAA/2021/Observational/Observational Solar Physics Problems.pdf',
    originalCaveat:
      'The four-page final question and its printed scores are used above. The supplied solution also contains an earlier question version, reproduced at the end of the solution. Its timestamp list differs from the numerical table; its 42.4-hour intermediate time and 49.7-hour total, and conflicting reweighting of sections 1.2/1.3, are retained as printed. The full2021 archive inventory has no separate solar-round general-instructions file or standalone emergency image set mentioned in the committee note; all six figures printed in the question/key, including seven selected frames, are included. The printed task requires the external Helioviewer data service.',
    remainingNote:
      'The problem uses the final four-page question and its printed scores. The solution includes an earlier version of the question. Its timestamps differ from its numerical table. It gives an intermediate time of 42.4 hours, a total of 49.7 hours, and conflicting weights for sections 1.2 and 1.3. The question and solution include six figures, with seven selected frames. The committee’s separate emergency image set remains unavailable. The task requires the external Helioviewer data service.',
    resources: [
      {
        label:
          'Solar observation exam instructions and reference tables (IOAA)',
        url: 'https://cdn.ioaastrophysics.org/assets/IOAA%20problems/14th%20IOAA%202021/Oservational%20Exam%20Solar%20Physics%20Instructions%202021%20IOAA.pdf',
      },
    ],
  },
  'igeo-2018-theory-wrt-question': {
    questionFile: 'География/iGeo/2018/WRT/WRT_QUESTION_2018iGeo.pdf',
    originalCaveat:
      'The Resource Booklet (Figures A1, B1–B3, C1–C4, E1–E4, F1–F3 and Table A1) referred to in the questions is not part of this archive file.',
    resources: [
      {
        label: 'Written Response Test resource booklet',
        archiveKey: 'География/iGeo/2018/WRT/WRT_RESOURCE BOOK_2018iGeo.pdf',
      },
    ],
  },
  'igeo-2019-theory-wrt-qa-booklet': {
    questionFile: 'География/iGeo/2019/WRT/2019WRT_QA_Booklet.pdf',
    originalCaveat:
      'The Resource Booklet (Figures A1–F2, Tables C1 and E1 and the Section C instructions) referred to in the questions is not part of this archive file.',
    resources: [
      {
        label: 'Written Response Test resource booklet',
        archiveKey: 'География/iGeo/2019/WRT/2019WRT_Resource_Booklet.pdf',
      },
    ],
  },
  'igeo-2021-experiment-fwe-i-tasks': {
    questionFile: 'География/iGeo/2021/FWE/iGEO_2021_FWE-I Tasks.pdf',
    originalCaveat:
      'The archive holds no official solutions or marking scheme for this Fieldwork Exercise; the printed Map of the FWE-I area and the Response Sheet referred to in the tasks are not part of this file.',
    remainingNote:
      'The Part I marking scheme and official solutions remain unavailable.',
    resources: [
      {
        label: 'Fieldwork Part I area map',
        archiveKey: 'География/iGeo/2021/FWE/iGEO_2021_FWE_I Map.pdf',
      },
      {
        label:
          'Fieldwork Part I response sheet (includes the Site 5 map extract)',
        archiveKey:
          'География/iGeo/2021/FWE/iGEO_2021_FWE_I Response Sheet.pdf',
      },
    ],
  },
  'ioaa-2025-data-analysis-questions': {
    questionFile:
      'Астрономия/Състезания/IOAA/2025/Data Analysis/Data-Analysis-Questions.pdf',
    problemIds: [
      'ioaa-2025-data-analysis-questions-pd01',
      'ioaa-2025-data-analysis-questions-pd02',
    ],
    originalCaveat:
      'The obtained Summary Answersheet contains D02 only. Referenced D01 response forms were unavailable; all D01 data graphs printed in the question and solution booklets are retained.',
    remainingNote:
      'The archived four-page summary answersheet covers D02. The organizer booklet contains response forms for both questions. All D01 graphs printed in the question and solution booklets are retained.',
    resources: [
      {
        label: 'Official summary answersheet (D01, pages 1–6; D02, pages 7–10)',
        url: 'https://ioaa2025.in/wp-content/uploads/2025/11/Data-Analysis-Summary-Answersheet.pdf',
      },
    ],
  },
};

export function resourceNoteFor(paper, problemId) {
  const note = resourcesByPaper[paper.id];
  // If the source or its original qualification changes, show the new caveat.
  if (
    note &&
    note.questionFile === paper.source?.archiveKey &&
    note.originalCaveat === paper.caveat &&
    (!note.problemIds || note.problemIds.includes(problemId))
  ) {
    if (note.resources.some(resource => resource.problemId)) {
      const resources = note.resources.filter(
        resource => resource.problemId === problemId
      );
      return resources.length ? { ...note, resources } : null;
    }
    return note;
  }
  return null;
}
