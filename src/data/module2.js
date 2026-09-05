export const module2Topics = [

  // ─────────────────────────────────────────────
  // P1 – Machine-Independent Macro Features  (78%)
  // ─────────────────────────────────────────────
  {
    id: "m2-t1",
    priority: 1,
    probability: 78,
    title: "Machine-Independent Macro Processor Features",
    shortTitle: "Macro Processor Features",
    module: 2,
    papersCount: 7,
    questions: [
      { year: "Dec 2018",      q: "With an example explain the generation of unique labels." },
      { year: "Jan/Feb 2020",  q: "With regard to Machine-Independent Macroprocessor features, explain: i) Concatenation ii) Generation of unique labels iii) Conditional Expansion iv) Keyword Parameters" },
      { year: "Jul/Aug 2022",  q: "Briefly illustrate: i) Concatenation of macroparameters ii) Generation of unique labels iii) Conditional macro expansion iv) Keyword macroparameters" },
      { year: "Sep/Oct 2022",  q: "Demonstrate i) Concatenation of Macro parameters ii) Generation of unique labels." },
      { year: "Aug 2024",      q: "Explain: i) Generation of unique labels ii) Keyword macro parameter" },
      { year: "Feb/Mar 2025",  q: "Explain: i) Generation of unique labels ii) Concatenation of parameters iii) Keyword parameters" },
    ],
    sections: [
      {
        heading: "i) Concatenation of Macro Parameters",
        content:
          "When a parameter must be joined with other text to form a symbol name.\n" +
          "Use the dot (.) as concatenation operator.",
        code:
          "        MACRO\n" +
          "ENTER   &NAME\n" +
          "&NAME.SAVE  RESW  1      ; concatenates parameter with 'SAVE'\n" +
          "        MEND\n\n" +
          "Invocation:  ENTER ALPHA\n" +
          "Expansion:   ALPHASAVE  RESW  1",
      },
      {
        heading: "ii) Generation of Unique Labels",
        content:
          "If a macro has internal labels (e.g., for loops) and is called multiple times,\n" +
          "duplicate labels cause assembler errors.\n\n" +
          "Solution: Labels inside macros start with $ — the processor replaces them with\n" +
          "a unique sequence ($AA, $AB, ...) on each expansion.",
        code:
          "        MACRO\n" +
          "RDBUFF  &INDEV, &BUFADR\n" +
          "$LOOP   TD    =X'&INDEV'\n" +
          "        JEQ   $LOOP         ; refers to $LOOP in this expansion only\n" +
          "        RD    =X'&INDEV'\n" +
          "        STCH  &BUFADR,X\n" +
          "        MEND\n\n" +
          "First call:   $LOOP → $AA\n" +
          "Second call:  $LOOP → $AB   (no conflict)",
      },
      {
        heading: "iii) Conditional Macro Expansion",
        content: "Use IF / ELSE / ENDIF inside a macro to include or skip code based on parameter values.",
        code:
          "        MACRO\n" +
          "RDBUFF  &INDEV, &BUFADR, &MAXLTH\n" +
          "        IF    (&MAXLTH EQ 0)\n" +
          "          TIX   MAXLEN          ; default: use MAXLEN\n" +
          "        ELSE\n" +
          "          TIX   =F'&MAXLTH'     ; use given value\n" +
          "        ENDIF\n" +
          "        MEND\n\n" +
          "Call: RDBUFF F1, BUFF, 0    → generates  TIX MAXLEN\n" +
          "Call: RDBUFF F1, BUFF, 100  → generates  TIX =F'100'",
      },
      {
        heading: "iv) Keyword Macro Parameters",
        content:
          "Normally parameters are positional (must appear in order).\n" +
          "Keyword parameters are specified by name in any order, with optional defaults.",
        code:
          "        MACRO\n" +
          "RDBUFF  &INDEV=F1, &BUFADR=BUFFER, &MAXLTH=0\n" +
          "        ...\n" +
          "        MEND\n\n" +
          "Positional call:  RDBUFF F2, BUFF, 100\n" +
          "Keyword call:     RDBUFF BUFADR=BUFF, INDEV=F2, MAXLTH=100\n" +
          "                  (order doesn't matter; unspecified params use defaults)",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P2 – Bootstrap Loader  (67%)
  // ─────────────────────────────────────────────
  {
    id: "m2-t2",
    priority: 2,
    probability: 67,
    title: "Bootstrap Loader",
    shortTitle: "Bootstrap Loader",
    module: 2,
    papersCount: 6,
    questions: [
      { year: "Jan/Feb 2020",  q: "What is a loader? Develop an algorithm for Bootstrap loader and explain the same." },
      { year: "Oct 2020",      q: "Write an algorithm for a simple Bootstrap loader and explain the same." },
      { year: "Jul/Aug 2022",  q: "Develop an SIC/XE program source code for Bootstrap loader to load OS at start address 80 and device address 'F1'." },
      { year: "Jul 2023",      q: "Write and explain bootstrap loader for SIC/XE." },
      { year: "Aug 2024",      q: "Give and explain the source program for a simple Bootstrap loader." },
      { year: "Feb/Mar 2025",  q: "Write bootstrap loader algorithm." },
    ],
    sections: [
      {
        heading: "What is a Bootstrap Loader?",
        content:
          "The bootstrap loader is stored in ROM and runs automatically when the computer is powered on.\n" +
          "It reads the OS (or a more complex loader) from a fixed device into memory, then jumps to it.\n" +
          "It performs NO relocation and NO linking.",
      },
      {
        heading: "Algorithm",
        code:
          "BEGIN\n" +
          "  X = 80              (starting address to load OS into)\n" +
          "  WHILE more bytes from device F1\n" +
          "    Wait until device F1 is ready  (TD loop)\n" +
          "    Read 1 byte from device F1     (RD)\n" +
          "    Store byte at memory[X]\n" +
          "    X = X + 1\n" +
          "  END WHILE\n" +
          "  Jump to address 80\n" +
          "END",
      },
      {
        heading: "SIC/XE Bootstrap Loader Source Program",
        code:
          "BOOT     START   0             ; stored in ROM, begins at address 0\n" +
          "         LDX     ZERO          ; X = 0\n" +
          "\n" +
          "RLOOP    TD      DEVICE        ; test device F1 — ready?\n" +
          "         JEQ     RLOOP         ; not ready → wait\n" +
          "         RD      DEVICE        ; read 1 byte → A register\n" +
          "         STCH    LOADAD,X      ; store byte at 80+X\n" +
          "         TIX     MAXMEM        ; X++ ; compare with limit\n" +
          "         JLT     RLOOP         ; continue\n" +
          "\n" +
          "         J       80            ; jump to loaded OS\n" +
          "\n" +
          "ZERO     WORD    0\n" +
          "MAXMEM   WORD    65536\n" +
          "DEVICE   BYTE    X'F1'         ; device address\n" +
          "LOADAD   WORD    80            ; OS load start address\n" +
          "         END     BOOT",
      },
      {
        heading: "Step-by-Step Explanation",
        content:
          "1. BOOT starts at ROM address 0 on power-on.\n" +
          "2. X = 0 (byte offset from address 80).\n" +
          "3. RLOOP: TD tests if device F1 is ready; waits (busy loop).\n" +
          "4. RD: Reads 1 byte from device F1 into accumulator A.\n" +
          "5. STCH: Stores the byte at memory address 80+X.\n" +
          "6. TIX: X++; checks against limit.\n" +
          "7. Loop continues until all bytes read.\n" +
          "8. J 80: Jumps to address 80 to execute the loaded OS.",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P3 – Macro Processor Data Structures  (67%)
  // ─────────────────────────────────────────────
  {
    id: "m2-t3",
    priority: 3,
    probability: 67,
    title: "Macro Processor — Data Structures",
    shortTitle: "Macro Processor Data Structures",
    module: 2,
    papersCount: 7,
    questions: [
      { year: "Dec 2018",      q: "Explain the data structures used in MACRO processors." },
      { year: "Jan/Feb 2020",  q: "What is Macro? Briefly discuss various data structures required for a design of Macroprocessor." },
      { year: "Jul/Aug 2022",  q: "Define Macro. Explain the various data structures used in the design of macroprocessor." },
      { year: "Jul 2023",      q: "Define Macro. Discuss the various data structures used in the implementation of one-pass macro processor." },
      { year: "Aug 2024",      q: "Define macro. Explain the various data structures used in the implementation of a one-pass macro processor." },
      { year: "Feb/Mar 2025",  q: "List and explain data structures required to implement macro processor." },
      { year: "Sep/Oct 2022",  q: "With their functionality, outline the data structures involved in macroprocessor." },
    ],
    sections: [
      {
        heading: "Definition of Macro",
        content:
          "A macro is a named block of code that can be invoked by name.\n" +
          "When invoked, the macro processor replaces the call with the macro body — this is called expansion.\n\n" +
          "Macro vs Subroutine:\n" +
          "• Macro: code is duplicated inline at each call; no runtime call overhead.\n" +
          "• Subroutine: single copy; called via JSUB/RSUB; has call overhead.",
      },
      {
        heading: "1. DEFTAB — Macro Definition Table",
        content:
          "Stores the body of every macro definition (line by line).\n" +
          "Parameters are stored in canonical form (?1, ?2, ...).\n" +
          "Implemented as an array or list of strings.",
        table: {
          headers: ["Index", "DEFTAB Entry"],
          rows: [
            ["0", "TD  =X'?1'"],
            ["1", "JEQ $LOOP"],
            ["2", "RD  =X'?1'"],
            ["3", "STCH ?2,X"],
            ["4", "MEND"],
          ],
        },
      },
      {
        heading: "2. NAMTAB — Macro Name Table",
        content: "Maps macro name → pointer into DEFTAB + parameter count.\nImplemented as a hash table.",
        table: {
          headers: ["Macro Name", "DEFTAB Start Ptr", "# Params"],
          rows: [
            ["RDBUFF", "0",  "5"],
            ["WRBUFF", "18", "3"],
          ],
        },
      },
      {
        heading: "3. ARGTAB — Argument Table",
        content:
          "Holds actual arguments for the current macro invocation.\n" +
          "Created at each call, discarded after expansion.\n\n" +
          "Example — RDBUFF F1, BUFFER, LENGTH:\n" +
          "  ARG[1] = F1\n" +
          "  ARG[2] = BUFFER\n" +
          "  ARG[3] = LENGTH\n\n" +
          "During expansion: ?1 → F1, ?2 → BUFFER, ?3 → LENGTH",
      },
      {
        heading: "How the Three Tables Interact",
        code:
          "Source line: RDBUFF F1, BUFFER\n" +
          "  1. Look up 'RDBUFF' in NAMTAB → get DEFTAB start = 0, #params = 2\n" +
          "  2. Fill ARGTAB: ARG[1]=F1, ARG[2]=BUFFER\n" +
          "  3. Read DEFTAB lines one by one\n" +
          "  4. Substitute ?1→F1, ?2→BUFFER in each line\n" +
          "  5. Replace $LOOP → unique label (e.g., $AA)\n" +
          "  6. Output expanded lines to assembler",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P4 – Dynamic Linking  (44%)
  // ─────────────────────────────────────────────
  {
    id: "m2-t4",
    priority: 4,
    probability: 44,
    title: "Dynamic Linking",
    shortTitle: "Dynamic Linking",
    module: 2,
    papersCount: 4,
    questions: [
      { year: "Dec 2018",      q: "With a neat diagram explain the process of Dynamic linking." },
      { year: "Jan/Feb 2019",  q: "What is Dynamic linking? Explain the process of loading and calling a subroutine using dynamic linking." },
      { year: "Jan/Feb 2020",  q: "Explain Dynamic linking with suitable diagram." },
      { year: "Aug 2024",      q: "Explain dynamic linking with suitable diagram." },
      { year: "Jul 2023",      q: "Explain the functions of dynamic linking with a diagram." },
    ],
    sections: [
      {
        heading: "Definition",
        content:
          "Dynamic Linking (load-on-call): Subroutines are NOT loaded at program start.\n" +
          "They are loaded and linked at RUNTIME only when first called.\n\n" +
          "Contrast — Static Linking: All routines linked before execution; entire program in memory.",
      },
      {
        heading: "Advantages",
        content:
          "1. Memory efficiency — only needed routines occupy memory.\n" +
          "2. Faster initial load — fewer routines to load at start.\n" +
          "3. Shared libraries — multiple programs share one in-memory copy (DLL / .so).\n" +
          "4. Easy updates — update a shared library without recompiling programs.",
      },
      {
        heading: "Process (Step-by-Step)",
        code:
          "Step 1: Program calls a subroutine (e.g., SQRT).\n" +
          "Step 2: OS checks if SQRT is already loaded in memory.\n" +
          "        YES → jump directly to it.\n" +
          "        NO  →\n" +
          "Step 3:   Find SQRT in the dynamic library on disk.\n" +
          "Step 4:   Load SQRT into memory.\n" +
          "Step 5:   Relocate SQRT (adjust its addresses).\n" +
          "Step 6:   Patch the call instruction to point to loaded SQRT.\n" +
          "Step 7:   Transfer control to SQRT.\n" +
          "          (All future calls jump directly — no re-loading)",
      },
      {
        heading: "Diagram",
        code:
          "BEFORE first call:\n" +
          "┌─────────────────┐        ┌─────────────────┐\n" +
          "│   Main Program  │        │   Disk (Library) │\n" +
          "│  CALL SQRT ─?─  │        │  [ SQRT routine ]│\n" +
          "└─────────────────┘        └─────────────────┘\n\n" +
          "AFTER first call (OS loads & links):\n" +
          "┌─────────────────┐        ┌──────────────────────┐\n" +
          "│   Main Program  │        │       Memory          │\n" +
          "│  CALL SQRT ─────┼───────►│  SQRT (loaded, linked)│\n" +
          "└─────────────────┘        └──────────────────────┘",
      },
      {
        heading: "Implementation",
        content:
          "• A stub (trampoline) is placed at the call address by the linker.\n" +
          "• On first call: stub invokes the dynamic loader → loads routine → patches stub.\n" +
          "• On subsequent calls: stub jumps directly to the loaded routine.\n\n" +
          "In ELF format (Linux):\n" +
          "  PLT (Procedure Linkage Table) — contains stubs.\n" +
          "  GOT (Global Offset Table) — stores actual addresses filled at runtime.",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P5 – Linking Loader vs Linkage Editor  (44%)
  // ─────────────────────────────────────────────
  {
    id: "m2-t5",
    priority: 5,
    probability: 44,
    title: "Linking Loader vs Linkage Editor",
    shortTitle: "Linking Loader vs Linkage Editor",
    module: 2,
    papersCount: 4,
    questions: [
      { year: "Jan/Feb 2020",  q: "Briefly explain linking loader and linkage editor with suitable diagram." },
      { year: "Oct 2020",      q: "Briefly explain linking loader and linkage loaders with neat diagram." },
      { year: "Jul/Aug 2022",  q: "Distinguish between linking loader and linkage editor with diagram." },
      { year: "Feb/Mar 2025",  q: "Explain linking loader and linkage editor with suitable figures." },
    ],
    sections: [
      {
        heading: "Linking Loader",
        content:
          "Combines linking and loading in ONE step:\n" +
          "1. Read object programs.\n" +
          "2. Resolve all external references.\n" +
          "3. Relocate addresses.\n" +
          "4. Load directly into memory for execution.\n\n" +
          "No intermediate file is produced.",
        code:
          "[Object Prog 1] ─┐\n" +
          "[Object Prog 2] ─┼──► [Linking Loader] ──► Memory (runs immediately)\n" +
          "[Library]       ─┘",
      },
      {
        heading: "Linkage Editor",
        content:
          "Performs linking as a SEPARATE step:\n" +
          "1. Read object programs.\n" +
          "2. Resolve all external references.\n" +
          "3. Relocate.\n" +
          "4. Write a LOAD MODULE (linked binary) to disk.\n\n" +
          "A separate simple loader later reads the load module into memory.",
        code:
          "[Object Prog 1] ─┐\n" +
          "[Object Prog 2] ─┼──► [Linkage Editor] ──► [Load Module on Disk]\n" +
          "[Library]       ─┘                                 │\n" +
          "                                            [Simple Loader]\n" +
          "                                                   │\n" +
          "                                                Memory",
      },
      {
        heading: "Comparison Table",
        table: {
          headers: ["Feature", "Linking Loader", "Linkage Editor"],
          rows: [
            ["Steps",           "Link + Load in one step",          "Link then Load (two separate steps)"],
            ["Output",          "Program in memory (no file saved)", "Load module saved on disk"],
            ["Re-run speed",    "Must re-link every run",            "Load module reused (faster re-run)"],
            ["Intermediate file","None",                            "Yes (load module / .exe)"],
            ["Best for",        "Development, dynamic environments", "Production, programs run many times"],
          ],
        },
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P6 – Linking Loader Pass-1 & Data Structures  (33%)
  // ─────────────────────────────────────────────
  {
    id: "m2-t6",
    priority: 6,
    probability: 33,
    title: "Linking Loader — Pass-1 Algorithm & Data Structures",
    shortTitle: "Linking Loader Pass-1",
    module: 2,
    papersCount: 3,
    questions: [
      { year: "Jan/Feb 2019",  q: "With an algorithm, explain Pass-1 of linking loader." },
      { year: "Jul/Aug 2022",  q: "With an algorithm, explain pass-1 of a linking loader." },
      { year: "Aug 2024",      q: "Explain the various data structures used for a linking loader." },
    ],
    sections: [
      {
        heading: "Data Structures",
        table: {
          headers: ["Structure", "Purpose"],
          rows: [
            ["ESTAB",    "External Symbol Table — maps symbol name → absolute address; one entry per global symbol"],
            ["PROGADDR", "Starting address where the linked program will be loaded (given by OS)"],
            ["CSADDR",   "Load address of the control section currently being processed"],
          ],
        },
      },
      {
        heading: "ESTAB Example",
        table: {
          headers: ["CSECT", "Symbol", "Address"],
          rows: [
            ["PROGA", "PROGA", "04000"],
            ["PROGA", "LISTA", "04024"],
            ["PROGB", "PROGB", "04060"],
            ["PROGB", "LISTB", "04080"],
          ],
        },
      },
      {
        heading: "Pass-1 Algorithm of Linking Loader",
        code:
          "BEGIN\n" +
          "  Get PROGADDR from OS\n" +
          "  CSADDR = PROGADDR\n\n" +
          "  WHILE more object programs DO\n" +
          "    Read Header (H) record of next control section\n\n" +
          "    IF CSECT name already in ESTAB\n" +
          "      Error: duplicate control section\n" +
          "    ELSE\n" +
          "      Add (CSECT name, CSADDR) to ESTAB\n\n" +
          "    Read next record\n" +
          "    WHILE record type == 'D'      (Define records)\n" +
          "      FOR each symbol in D record\n" +
          "        IF symbol in ESTAB → Error: duplicate symbol\n" +
          "        ELSE → Add (symbol, CSADDR + offset) to ESTAB\n" +
          "      Read next record\n\n" +
          "    WHILE record type != 'E'      (skip T and M records)\n" +
          "      Read next record\n\n" +
          "    CSADDR = CSADDR + control_section_length\n" +
          "  END WHILE\n" +
          "END",
      },
      {
        heading: "Pass-2 Algorithm (Brief)",
        code:
          "BEGIN\n" +
          "  CSADDR = PROGADDR\n" +
          "  WHILE more object programs DO\n" +
          "    WHILE record != 'E' DO\n" +
          "      IF record type == 'T'\n" +
          "        Copy object code to memory at CSADDR + start_addr\n" +
          "      IF record type == 'M'\n" +
          "        Look up symbol in ESTAB\n" +
          "        Apply address to the specified field in memory\n" +
          "    CSADDR += section_length\n" +
          "  END WHILE\n" +
          "  Jump to execution start\n" +
          "END",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P7 – Absolute Loader  (33%)
  // ─────────────────────────────────────────────
  {
    id: "m2-t7",
    priority: 7,
    probability: 33,
    title: "Absolute Loader",
    shortTitle: "Absolute Loader",
    module: 2,
    papersCount: 3,
    questions: [
      { year: "Dec 2018",      q: "Write and explain the algorithm for an absolute loader." },
      { year: "Jan/Feb 2019",  q: "Explain the absolute loader and write its algorithm." },
      { year: "Sep/Oct 2022",  q: "With algorithm, explain absolute loader for SIC." },
    ],
    sections: [
      {
        heading: "Definition",
        content:
          "An absolute loader reads an object program with fixed absolute addresses\n" +
          "and loads it directly into memory. It performs NO relocation and NO linking.",
      },
      {
        heading: "Object Program Format",
        code:
          "H  Name(6)  StartAddr(6)  Length(6)    ← Header\n" +
          "T  StartAddr(6)  Length(2)  ObjCode...  ← Text\n" +
          "E  ExecAddr(6)                           ← End",
      },
      {
        heading: "Algorithm",
        code:
          "BEGIN\n" +
          "  Read Header (H) record      ; get program name, start, length\n" +
          "  Read next record\n\n" +
          "  WHILE record type != 'E' DO\n" +
          "    IF record type == 'T'\n" +
          "      Read start_address and byte_count from record\n" +
          "      FOR i = 0 to byte_count - 1\n" +
          "        Read next byte of object code\n" +
          "        memory[start_address + i] = byte\n" +
          "    Read next record\n" +
          "  END WHILE\n\n" +
          "  Read execution_address from 'E' record\n" +
          "  Jump to execution_address\n" +
          "END",
      },
      {
        heading: "Example",
        code:
          "Object Program:\n" +
          "  H COPY  001000  001073\n" +
          "  T 001000  1E  17202D 692027 ...\n" +
          "  T 001030  15  3E2003 ...\n" +
          "  E 001000\n\n" +
          "Loader actions:\n" +
          "  1. H record → program starts at 001000.\n" +
          "  2. T record → copy 30 bytes to memory[1000..101D].\n" +
          "  3. T record → copy 21 bytes to memory[1030...].\n" +
          "  4. E record → jump to 001000.",
      },
      {
        heading: "Advantages / Disadvantages",
        content:
          "Advantages:\n" +
          "• Very simple to implement.\n" +
          "• Fast — no computation.\n\n" +
          "Disadvantages:\n" +
          "• Program must always load at the same fixed address.\n" +
          "• Cannot link multiple object programs.\n" +
          "• Unusable in multiprogramming environments.",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P8 – One-Pass Macro Processor  (33%)
  // ─────────────────────────────────────────────
  {
    id: "m2-t8",
    priority: 8,
    probability: 33,
    title: "One-Pass Macro Processor",
    shortTitle: "One-Pass Macro Processor",
    module: 2,
    papersCount: 3,
    questions: [
      { year: "Oct 2020",      q: "Write an algorithm for a one-pass macro processor." },
      { year: "Jul 2023",      q: "Discuss in detail the various data structures used in the implementation of one-pass macro processor." },
      { year: "Feb/Mar 2025",  q: "Write the functions DEFINE and EXPAND used in one pass macro processor." },
    ],
    sections: [
      {
        heading: "Overview",
        content:
          "Processes macro definitions and macro expansions in a SINGLE scan.\n" +
          "Rule: Macros must be defined before they are used (no forward macro references).\n\n" +
          "Data structures: DEFTAB, NAMTAB, ARGTAB (same as general macro processor).",
      },
      {
        heading: "Main Algorithm",
        code:
          "EXPANDING = FALSE\n" +
          "Read first source line\n\n" +
          "WHILE not end of input DO\n" +
          "  IF EXPANDING\n" +
          "    line = next line from DEFTAB\n" +
          "    IF line == MEND → EXPANDING = FALSE ; read next source line\n" +
          "  ELSE\n" +
          "    Read next source line\n\n" +
          "  IF opcode == 'MACRO'\n" +
          "    CALL DEFINE()\n" +
          "  ELSE IF opcode is in NAMTAB\n" +
          "    CALL EXPAND()\n" +
          "  ELSE\n" +
          "    Output line to assembler\n" +
          "END WHILE",
      },
      {
        heading: "DEFINE Function",
        code:
          "FUNCTION DEFINE():\n" +
          "  // Current line: macroname  MACRO  param_list\n" +
          "  Add macro_name to NAMTAB, set DEFTAB start pointer\n\n" +
          "  Read next source line\n" +
          "  WHILE line != 'MEND' DO\n" +
          "    Replace parameter names with ?1, ?2, ...\n" +
          "    Append modified line to DEFTAB\n" +
          "    Read next source line\n" +
          "  END WHILE\n" +
          "  Add MEND marker to DEFTAB\n" +
          "  Update NAMTAB with end pointer and parameter count",
      },
      {
        heading: "EXPAND Function",
        code:
          "FUNCTION EXPAND():\n" +
          "  // Current line: MACRO_NAME  arg1, arg2, ...\n" +
          "  Look up macro in NAMTAB → get DEFTAB start pointer\n\n" +
          "  Fill ARGTAB with actual arguments from invocation line\n" +
          "    ARG[1] = arg1,  ARG[2] = arg2, ...\n\n" +
          "  EXPANDING = TRUE\n" +
          "  FOR each line in DEFTAB (from start to MEND)\n" +
          "    Substitute ?1 → ARG[1], ?2 → ARG[2], ...\n" +
          "    Replace $LABEL → unique generated label ($AA, $AB, ...)\n" +
          "    IF line opcode in NAMTAB → CALL EXPAND() recursively\n" +
          "    ELSE Output expanded line\n" +
          "  EXPANDING = FALSE",
      },
      {
        heading: "Example",
        code:
          "Macro RDBUFF defined with body:\n" +
          "  DEFTAB[0]: 'TD   =X'?1''\n" +
          "  DEFTAB[1]: 'JEQ  $LOOP'\n" +
          "  DEFTAB[2]: 'RD   =X'?1''\n" +
          "  DEFTAB[3]: 'STCH ?2,X'\n\n" +
          "Invocation: RDBUFF F1, BUFFER\n" +
          "ARGTAB: ARG[1]=F1, ARG[2]=BUFFER\n\n" +
          "Expansion output:\n" +
          "  TD   =X'F1'\n" +
          "  JEQ  $AA           ← $LOOP replaced by unique $AA\n" +
          "  RD   =X'F1'\n" +
          "  STCH BUFFER,X",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P9 – Loader Design Options  (33%)
  // ─────────────────────────────────────────────
  {
    id: "m2-t9",
    priority: 9,
    probability: 33,
    title: "Loader Design Options / Machine-Independent Loader Features",
    shortTitle: "Loader Design Options",
    module: 2,
    papersCount: 3,
    questions: [
      { year: "Feb/Mar 2025",  q: "Explain Machine Independent Loader Features." },
      { year: "Jul 2023",      q: "Explain different loader option commands with example." },
      { year: "Sep/Oct 2022",  q: "Discuss with suitable diagram the design options for loader." },
    ],
    sections: [
      {
        heading: "Design Options for Loaders",
        table: {
          headers: ["Type", "Description"],
          rows: [
            ["Absolute Loader",    "No relocation, no linking. Fixed addresses only."],
            ["Relocating Loader",  "Performs relocation but no external symbol linking."],
            ["Linking Loader",     "Performs both relocation AND external symbol linking."],
            ["Linkage Editor",     "Links separately → produces load module; a simple loader loads it."],
          ],
        },
      },
      {
        heading: "Machine-Independent Loader Features (Loader Commands)",
        content: "These are commands given to the loader at load time to control how linking and loading are done.",
      },
      {
        heading: "1. INCLUDE Command",
        content:
          "Syntax: INCLUDE program_name (library_name)\n\n" +
          "Instructs the loader to fetch and link the named object program from the specified library.\n\n" +
          "Example:\n" +
          "  INCLUDE RDREC (UTIL.LIB)\n" +
          "  INCLUDE WRREC (UTIL.LIB)",
      },
      {
        heading: "2. DELETE Command",
        content:
          "Syntax: DELETE csect_name\n\n" +
          "Tells the loader to skip loading the named control section.\n\n" +
          "Example:\n" +
          "  DELETE OLDRTN    ; do not load old version",
      },
      {
        heading: "3. CHANGE Command",
        content:
          "Syntax: CHANGE old_name, new_name\n\n" +
          "Renames a symbol — redirects all references from old to new.\n\n" +
          "Example:\n" +
          "  CHANGE RDREC, INPREC    ; calls to RDREC now go to INPREC",
      },
      {
        heading: "4. LIBRARY Command",
        content:
          "Syntax: LIBRARY lib_name\n\n" +
          "Specifies a library to search automatically for any unresolved external symbols.\n\n" +
          "Example:\n" +
          "  LIBRARY SYSLIB",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P10 – Machine-Dependent Loader Features  (33%)
  // ─────────────────────────────────────────────
  {
    id: "m2-t10",
    priority: 10,
    probability: 33,
    title: "Machine-Dependent Loader Features / Relocation in Loader",
    shortTitle: "Machine-Dependent Loader Features",
    module: 2,
    papersCount: 3,
    questions: [
      { year: "Jan/Feb 2019",  q: "Explain machine dependent features of loader." },
      { year: "Dec 2018",      q: "What is relocating loader? Explain two methods used for specifying relocation as a part of object program." },
      { year: "Jul 2023",      q: "Explain two ways of program relocation in loader." },
    ],
    sections: [
      {
        heading: "Relocating Loader — Definition",
        content:
          "Loads a program at any available memory address, not a fixed one.\n" +
          "Adjusts all address-dependent fields:\n\n" +
          "  Relocation Amount = Actual Load Address − Assembled Start Address",
      },
      {
        heading: "Method 1 — Modification Records (M Records)",
        content:
          "The assembler writes an M record for every field that contains a relocatable address.\n\n" +
          "Format:  M | field_address | length_in_half_bytes\n\n" +
          "Loader action: field_value += relocation_amount\n\n" +
          "Example:\n" +
          "  M 000007 05\n" +
          "  → 20-bit field at address 000007 is adjusted by the load address.",
      },
      {
        heading: "Method 2 — Relocation Bit Map",
        content:
          "A bit string is stored with the object code.\n" +
          "  Bit = 1 → this word contains an address → add relocation amount.\n" +
          "  Bit = 0 → this word is data → do not modify.\n\n" +
          "Example (6 words):\n" +
          "  Words:   W0  W1  W2  W3  W4  W5\n" +
          "  Bitmap:   1   0   1   1   0   0\n" +
          "  → W0, W2, W3 are relocated; W1, W4, W5 are not.",
      },
      {
        heading: "Machine-Dependent Features",
        content:
          "1. Relocation — method depends on instruction format (SIC: 15-bit addr; SIC/XE: PC-rel, base-rel, Format 4).\n" +
          "2. Address alignment — loader may need to pad to word/half-word boundaries.\n" +
          "3. Register initialization — after loading, loader may need to set B (base register) or S (stack pointer).\n" +
          "4. Memory protection — loading OS vs user program may require privilege-level changes.",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P11 – Macro Processing in Language Translators  (11%)
  // ─────────────────────────────────────────────
  {
    id: "m2-t11",
    priority: 11,
    probability: 11,
    title: "Macro Processing within Language Translators",
    shortTitle: "Macro in Language Translators",
    module: 2,
    papersCount: 1,
    questions: [
      { year: "Dec 2018", q: "Explain Macro processing within language translators." },
    ],
    sections: [
      {
        heading: "Three Approaches",
        table: {
          headers: ["Approach", "How it works", "Example"],
          rows: [
            ["Separate Preprocessor", "Macro processor is a standalone tool. Runs BEFORE the compiler/assembler.", "C preprocessor (cpp)"],
            ["Integrated (built-in)", "Macro expansion done INSIDE the compiler during lexical/parse phase.", "MASM, GNU AS"],
            ["Intermediate-code level","Macros expanded after parsing but before code generation.", "Some research compilers"],
          ],
        },
      },
      {
        heading: "Advantages of Integration",
        content:
          "1. Single pass — faster overall.\n" +
          "2. Macro processor shares the compiler's symbol table → type checking on arguments.\n" +
          "3. Better error messages (original source line is known).",
      },
      {
        heading: "Disadvantages of Integration",
        content:
          "1. Increases compiler complexity.\n" +
          "2. Harder to maintain.\n" +
          "3. Tied to one language/compiler — not reusable.",
      },
    ],
  },
];
