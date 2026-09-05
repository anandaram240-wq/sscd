export const module1Topics = [

  // ─────────────────────────────────────────────
  // P1 – SIC / SIC-XE Architecture  (90%)
  // ─────────────────────────────────────────────
  {
    id: "m1-t1",
    priority: 1,
    probability: 90,
    title: "SIC / SIC-XE Machine Architecture",
    shortTitle: "SIC / SIC-XE Architecture",
    module: 1,
    papersCount: 8,
    questions: [
      { year: "Dec 2018",      q: "Explain SIC machine architecture." },
      { year: "Jan/Feb 2019",  q: "Explain the SIC machine architecture in detail." },
      { year: "Jan/Feb 2020",  q: "Explain SIC/XE machine architecture in detail." },
      { year: "Oct 2020",      q: "Explain SIC/XE machine architecture." },
      { year: "Jul/Aug 2022",  q: "Explain instruction formats and addressing modes in SIC/XE machine architecture by clearly indicating the different flag bits." },
      { year: "Sep/Oct 2022",  q: "Discuss the architecture of standard SIC machine." },
      { year: "Jul 2023",      q: "Explain in detail SIC Machine architecture." },
      { year: "Aug 2024",      q: "Explain SIC architecture in detail." },
      { year: "Feb/Mar 2025",  q: "Explain the registers, instruction set and instruction format of SIC-XE." },
    ],
    sections: [
      {
        heading: "PART A — SIC (Simplified Instructional Computer)",
        content: null,
      },
      {
        heading: "Memory",
        content:
          "• 8-bit bytes; 3 consecutive bytes = 1 word (24 bits).\n" +
          "• Total memory = 32,768 bytes (2¹⁵).",
      },
      {
        heading: "Registers",
        table: {
          headers: ["Mnemonic", "Number", "Name", "Function"],
          rows: [
            ["A",  "0", "Accumulator",      "Arithmetic & logic operations"],
            ["X",  "1", "Index Register",   "Used in indexed addressing (EA = addr + X)"],
            ["L",  "2", "Linkage Register", "Stores return address for JSUB"],
            ["PC", "8", "Program Counter",  "Address of next instruction"],
            ["SW", "9", "Status Word",      "Condition codes (CC): <, =, >"],
          ],
        },
      },
      {
        heading: "Data Formats",
        content:
          "• Integer: 24-bit binary (1 word).\n" +
          "• Character: 8-bit ASCII.\n" +
          "• No floating-point in standard SIC.",
      },
      {
        heading: "Instruction Format (3 bytes = 24 bits)",
        code:
          "┌──────────────┬───┬───────────────────┐\n" +
          "│   OPCODE (8) │ x │   ADDRESS (15)    │\n" +
          "└──────────────┴───┴───────────────────┘\n\n" +
          "x = 0 → Direct:   EA = address\n" +
          "x = 1 → Indexed:  EA = address + (X)",
      },
      {
        heading: "Key Instructions",
        table: {
          headers: ["Mnemonic", "Opcode", "Operation"],
          rows: [
            ["LDA m",  "00", "A ← (m)"],
            ["STA m",  "0C", "m ← (A)"],
            ["LDX m",  "04", "X ← (m)"],
            ["ADD m",  "18", "A ← (A) + (m)"],
            ["SUB m",  "1C", "A ← (A) − (m)"],
            ["MUL m",  "20", "A ← (A) × (m)"],
            ["DIV m",  "24", "A ← (A) ÷ (m)"],
            ["COMP m", "28", "Set CC by comparing A with (m)"],
            ["JLT m",  "38", "Jump if CC < 0"],
            ["JEQ m",  "30", "Jump if CC = 0"],
            ["JGT m",  "34", "Jump if CC > 0"],
            ["JSUB m", "48", "L ← PC ; jump to m"],
            ["RSUB",   "4C", "PC ← L (return)"],
            ["TIX m",  "2C", "X = X+1 ; compare X with (m) ; set CC"],
            ["LDCH m", "50", "Load rightmost byte of A from m"],
            ["STCH m", "54", "Store rightmost byte of A to m"],
            ["TD m",   "E0", "Test device m; set CC"],
            ["RD m",   "D8", "Read byte from device m → A[7:0]"],
            ["WD m",   "DC", "Write A[7:0] to device m"],
          ],
        },
      },
      {
        heading: "PART B — SIC/XE (eXtra Equipment)",
        content: "SIC/XE is upward-compatible with SIC. It adds more registers, floating-point, 1 MB memory, and flexible addressing.",
      },
      {
        heading: "Additional Registers (SIC/XE only)",
        table: {
          headers: ["Mnemonic", "Number", "Name", "Function"],
          rows: [
            ["B", "3", "Base Register",          "Base-relative addressing"],
            ["S", "4", "Stack Pointer",           "Stack operations"],
            ["F", "5", "Floating-Point Acc.",     "48-bit floating-point arithmetic"],
            ["T", "6", "T Register",              "General purpose / string comparison"],
          ],
        },
      },
      {
        heading: "Memory & Data Formats (SIC/XE)",
        content:
          "• Memory: 1 MB (2²⁰ bytes).\n" +
          "• Floating-point: 48-bit (1 sign + 11 exponent + 36 mantissa).",
      },
      {
        heading: "Instruction Formats (SIC/XE)",
        code:
          "FORMAT 1 (1 byte):\n" +
          "┌────────────┐\n" +
          "│  OPCODE(8) │\n" +
          "└────────────┘\n" +
          "Examples: FIX, FLOAT, NORM, HIO, SIO, TIO\n\n" +

          "FORMAT 2 (2 bytes):\n" +
          "┌────────────┬──────┬──────┐\n" +
          "│  OPCODE(8) │ r1(4)│ r2(4)│\n" +
          "└────────────┴──────┴──────┘\n" +
          "Examples: ADDR, SUBR, MULR, DIVR, COMPR, RMO\n\n" +

          "FORMAT 3 (3 bytes)  — e = 0:\n" +
          "┌────────┬──┬──┬──────────────────────────┐\n" +
          "│OP(6)   │n │i │ x│b│p│e │  disp (12)     │\n" +
          "└────────┴──┴──┴──────────────────────────┘\n\n" +

          "FORMAT 4 (4 bytes)  — e = 1:\n" +
          "┌────────┬──┬──┬──────────────────────────────┐\n" +
          "│OP(6)   │n │i │ x│b│p│e │   address (20)    │\n" +
          "└────────┴──┴──┴──────────────────────────────┘",
      },
      {
        heading: "Flag Bits (n, i, x, b, p, e)",
        table: {
          headers: ["Flag", "Meaning when = 1"],
          rows: [
            ["n", "Indirect addressing: EA = (disp field) → then fetch from that address"],
            ["i", "Immediate addressing: operand is the value itself, no memory access"],
            ["x", "Indexed: add (X) to computed EA"],
            ["b", "Base-relative: EA = disp + (B)"],
            ["p", "PC-relative: EA = disp + (PC)"],
            ["e", "Extended (Format 4): use 20-bit address field"],
          ],
        },
      },
      {
        heading: "Addressing Modes Summary",
        table: {
          headers: ["Mode", "n", "i", "Effective Address"],
          rows: [
            ["Immediate",    "0", "1", "Operand = disp (no memory reference)"],
            ["Indirect",     "1", "0", "EA = (disp) — pointer dereference"],
            ["Simple",       "1", "1", "EA = disp (standard)"],
            ["PC-relative",  "1", "1", "EA = disp + (PC),  p=1"],
            ["Base-relative","1", "1", "EA = disp + (B),   b=1"],
            ["Indexed",      "—", "—", "Final EA += (X) when x=1"],
            ["Format 4",     "—", "—", "EA = 20-bit address directly (e=1)"],
          ],
        },
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P2 – Pass-1 / Pass-2 Algorithm  (78%)
  // ─────────────────────────────────────────────
  {
    id: "m1-t2",
    priority: 2,
    probability: 78,
    title: "Pass-1 & Pass-2 Algorithm of Two-Pass Assembler",
    shortTitle: "Two-Pass Assembler Algorithm",
    module: 1,
    papersCount: 7,
    questions: [
      { year: "Dec 2018",      q: "Write and explain the algorithm for pass-1 of two pass assembler." },
      { year: "Jan/Feb 2019",  q: "Give the algorithm for Pass-1 and Pass-2 assembler." },
      { year: "Jan/Feb 2020",  q: "Explain the data structure and PASS-1 algorithm of SIC assembler." },
      { year: "Oct 2020",      q: "List the functions of Pass-1 and Pass-2 of a two pass assembler." },
      { year: "Jul/Aug 2022",  q: "Identify the data structures used in 2-pass assembler and hence write an algorithm for pass-1 of 2-pass assembler." },
      { year: "Sep/Oct 2022",  q: "With algorithm, explain working of pass-1 of 2-pass assembler." },
      { year: "Aug 2024",      q: "Write and explain the algorithm for a pass-1 for two-pass assembler." },
      { year: "Feb/Mar 2025",  q: "Write pass-2 algorithm of a two pass assembler." },
    ],
    sections: [
      {
        heading: "Why Two Passes?",
        content:
          "A forward reference is a label used before it is defined.\n" +
          "Pass 1 collects all label addresses → Pass 2 uses them to generate correct object code.",
      },
      {
        heading: "Data Structures Used",
        table: {
          headers: ["Structure", "Purpose"],
          rows: [
            ["OPTAB",  "Mnemonic → opcode + format (read-only hash table)"],
            ["SYMTAB", "Label → address (built in Pass 1, used in Pass 2)"],
            ["LOCCTR", "Location counter — tracks current instruction address"],
            ["Intermediate File", "Output of Pass 1; contains LOCCTR value + source line per statement"],
            ["LITTAB", "Literal → value + address (for literals)"],
          ],
        },
      },
      {
        heading: "Functions of Pass 1",
        content:
          "1. Assign an address to every statement (update LOCCTR).\n" +
          "2. Build SYMTAB — store every label with its LOCCTR value.\n" +
          "3. Process assembler directives that affect addresses (RESW, RESB, BYTE, WORD).\n" +
          "4. Write intermediate file for Pass 2.",
      },
      {
        heading: "Pass-1 Algorithm",
        code:
          "BEGIN\n" +
          "  Read first line\n" +
          "  IF opcode == 'START'\n" +
          "    LOCCTR = operand (starting address)\n" +
          "    Write line to intermediate file\n" +
          "    Read next line\n" +
          "  ELSE\n" +
          "    LOCCTR = 0\n" +
          "\n" +
          "  WHILE opcode != 'END'\n" +
          "    IF not a comment line\n" +
          "      IF LABEL field not blank\n" +
          "        IF LABEL in SYMTAB → error: duplicate symbol\n" +
          "        ELSE → insert (LABEL, LOCCTR) into SYMTAB\n" +
          "\n" +
          "      IF opcode in OPTAB\n" +
          "        LOCCTR += instruction length (1 / 2 / 3 / 4 bytes)\n" +
          "      ELSE IF opcode == 'WORD'  → LOCCTR += 3\n" +
          "      ELSE IF opcode == 'RESW'  → LOCCTR += 3 × operand\n" +
          "      ELSE IF opcode == 'RESB'  → LOCCTR += operand\n" +
          "      ELSE IF opcode == 'BYTE'  → LOCCTR += length of constant\n" +
          "      ELSE → error: invalid opcode\n" +
          "\n" +
          "    Write line + LOCCTR to intermediate file\n" +
          "    Read next line\n" +
          "  END WHILE\n" +
          "\n" +
          "  Write last line (END) to intermediate file\n" +
          "  Save SYMTAB for Pass 2\n" +
          "END",
      },
      {
        heading: "Functions of Pass 2",
        content:
          "1. Translate opcodes using OPTAB.\n" +
          "2. Resolve symbol addresses using SYMTAB.\n" +
          "3. Convert BYTE/WORD constants to object code.\n" +
          "4. Write Header (H), Text (T), and End (E) records to object program.",
      },
      {
        heading: "Pass-2 Algorithm",
        code:
          "BEGIN\n" +
          "  Read first line from intermediate file\n" +
          "  IF opcode == 'START'\n" +
          "    Write H record to object program\n" +
          "    Read next line\n" +
          "\n" +
          "  Initialize empty Text record\n" +
          "\n" +
          "  WHILE opcode != 'END'\n" +
          "    IF not a comment\n" +
          "      IF opcode in OPTAB\n" +
          "        IF operand in SYMTAB → get address\n" +
          "        ELSE IF operand blank → address = 0\n" +
          "        ELSE → error: undefined symbol\n" +
          "        Assemble opcode + address → object code\n" +
          "      ELSE IF opcode == 'BYTE' or 'WORD'\n" +
          "        Convert constant → object code\n" +
          "\n" +
          "      IF object code fits in current T record\n" +
          "        Append to T record\n" +
          "      ELSE\n" +
          "        Write current T record to object program\n" +
          "        Start new T record\n" +
          "\n" +
          "    Read next line from intermediate file\n" +
          "  END WHILE\n" +
          "\n" +
          "  Write last T record\n" +
          "  Write E record (with start execution address)\n" +
          "END",
      },
      {
        heading: "Object Program Record Format",
        code:
          "H  | Program Name (6) | Start Address (6) | Length (6)\n" +
          "T  | Start Addr (6)   | Length (2)        | Object Code ...\n" +
          "E  | Execution Start Address (6)",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P3 – Data Structures in Assembler  (56%)
  // ─────────────────────────────────────────────
  {
    id: "m1-t3",
    priority: 3,
    probability: 56,
    title: "Data Structures Used in Assembler",
    shortTitle: "Assembler Data Structures",
    module: 1,
    papersCount: 5,
    questions: [
      { year: "Oct 2020",      q: "List and explain the data structures used in assembler." },
      { year: "Jul 2023",      q: "Explain the different data structures used in designing SIC assembler." },
      { year: "Jul/Aug 2022",  q: "Identify the data structures used in 2-pass assembler." },
      { year: "Feb/Mar 2025",  q: "List and explain basic assembler functions." },
      { year: "Feb/Mar 2025",  q: "Briefly explain data structures used in an assembler." },
    ],
    sections: [
      {
        heading: "1. OPTAB — Operation Code Table",
        content:
          "• Stores mnemonic → opcode + instruction format/length.\n" +
          "• Used in both passes.\n" +
          "• Implemented as a static hash table (read-only).",
        table: {
          headers: ["Mnemonic", "Opcode", "Format", "Length"],
          rows: [
            ["LDA",  "00", "3/4", "3 or 4"],
            ["STA",  "0C", "3/4", "3 or 4"],
            ["ADD",  "18", "3/4", "3 or 4"],
            ["ADDR", "90", "2",   "2"],
            ["FIX",  "C4", "1",   "1"],
          ],
        },
      },
      {
        heading: "2. SYMTAB — Symbol Table",
        content:
          "• Stores label → address (and flags: relocatable/absolute, errors).\n" +
          "• Built during Pass 1, read during Pass 2.\n" +
          "• Implemented as a hash table for fast lookup.",
        table: {
          headers: ["Symbol", "Value (Address)", "Flag"],
          rows: [
            ["FIRST",  "0000", "R"],
            ["CLOOP",  "0006", "R"],
            ["LENGTH", "0033", "R"],
            ["BUFFER", "0036", "R"],
          ],
        },
      },
      {
        heading: "3. LOCCTR — Location Counter",
        content:
          "• A single variable that holds the address of the current statement.\n" +
          "• Initialized to START operand (or 0).\n" +
          "• Incremented after each statement by its size.\n" +
          "• Value is saved into SYMTAB when a label is seen.",
      },
      {
        heading: "4. Intermediate File",
        content:
          "• Written by Pass 1, read by Pass 2.\n" +
          "• Each line contains: LOCCTR | Label | Opcode | Operand | Error flags.\n" +
          "• Avoids re-reading the original source program in Pass 2.",
      },
      {
        heading: "5. LITTAB — Literal Table",
        content:
          "• Stores literals used in the program.\n" +
          "• Columns: Literal name | Value | Length | Address.\n" +
          "• Address is assigned when LTORG (or END) is encountered.",
        table: {
          headers: ["Literal", "Value", "Length", "Address"],
          rows: [
            ["=C'EOF'", "454F46", "3", "1062"],
            ["=X'05'",  "05",     "1", "1065"],
          ],
        },
      },
      {
        heading: "Basic Assembler Functions",
        content:
          "1. Translate mnemonic opcodes → machine opcodes (OPTAB).\n" +
          "2. Resolve symbolic operands → machine addresses (SYMTAB).\n" +
          "3. Build correct machine instruction format.\n" +
          "4. Convert BYTE/WORD constants → binary/hex object code.\n" +
          "5. Write the object program (H, T, E records).",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P4 – Object Code Numerical  (44%)
  // ─────────────────────────────────────────────
  {
    id: "m1-t4",
    priority: 4,
    probability: 44,
    title: "Numerical: Generate Object Code / Symbol Table",
    shortTitle: "Object Code Numerical",
    module: 1,
    papersCount: 4,
    questions: [
      { year: "Jan/Feb 2020", q: "Generate the symbol table and write the object code for the following SIC/XE program. (LDX=04, LDA=00, LDB=68, ADD=18, TIX=2C, JLT=38, STA=0C, RSUB=4C)" },
      { year: "Jul/Aug 2022", q: "Generate the object code for the following SIC/XE source program. (CLEAR=B4, LDA=00, LDB=68, ADD=18, TIX=2C, JLT=38, STA=0C)" },
      { year: "Jul 2023",     q: "Generate the object code for the following SIC/XE source program. (LDX:04, LDA:00, LDB:68, ADD:18, TIX:2C, JLT:38, STA:0C, RSUB:4C)" },
      { year: "Aug 2024",     q: "Generate the object code for the following source program. (LDX:04, LDA:00, ADD:18, TIX:2C, JLT:38, STA:0C, RSUB:4C)" },
    ],
    sections: [
      {
        heading: "Standard SIC Program (used in all these numericals)",
        content: "This is the classic program that appears every time. Memorize it.",
      },
      {
        heading: "Source Program with LOCCTR and Object Code",
        table: {
          headers: ["LOCCTR", "Label", "Op", "Operand", "Object Code"],
          rows: [
            ["1000", "PROG",   "START", "1000", "—"],
            ["1000", "FIRST",  "LDX",   "ZERO",   "04101C"],
            ["1003", "",       "LDA",   "ALPHA",  "00101E"],
            ["1006", "LOOP",   "ADD",   "BETA",   "181020"],
            ["1009", "",       "TIX",   "GAMMA",  "2C1022"],
            ["100C", "",       "JLT",   "LOOP",   "381006"],
            ["100F", "",       "STA",   "RESULT", "0C1024"],
            ["1012", "",       "LDX",   "ZERO",   "04101C"],
            ["1015", "",       "RSUB",  "",       "4C0000"],
            ["1018", "ZERO",   "WORD",  "0",      "000000"],
            ["101B", "ONE",    "WORD",  "1",      "000001"],
            ["101C", "TEMP",   "RESW",  "1",      "—"],
            ["101F", "ALPHA",  "WORD",  "5",      "000005"],
            ["1022", "BETA",   "WORD",  "3",      "000003"],
            ["1025", "GAMMA",  "WORD",  "6",      "000006"],
            ["1028", "RESULT", "RESW",  "1",      "—"],
          ],
        },
      },
      {
        heading: "Symbol Table (SYMTAB)",
        table: {
          headers: ["Symbol", "Address"],
          rows: [
            ["PROG",   "1000"],
            ["FIRST",  "1000"],
            ["LOOP",   "1006"],
            ["ZERO",   "1018"],
            ["ONE",    "101B"],
            ["TEMP",   "101C"],
            ["ALPHA",  "101F"],
            ["BETA",   "1022"],
            ["GAMMA",  "1025"],
            ["RESULT", "1028"],
          ],
        },
      },
      {
        heading: "How Object Code is Formed (SIC)",
        content:
          "Object code = OPCODE (8 bits) | x (1 bit) | ADDRESS (15 bits)\n\n" +
          "Example — LDX ZERO at 1000:\n" +
          "  OPCODE of LDX = 04 hex\n" +
          "  x = 0 (not indexed), ADDRESS of ZERO = 101C hex → but wait,\n" +
          "  Wait — in SIC, address field is 15 bits so addresses up to 7FFF.\n" +
          "  Combined: 04 | 0 | 101C (in actual SIC the address fits in 15 bits)\n" +
          "  Object code = 04 101C → written as 04101C\n\n" +
          "Example — RSUB:\n" +
          "  OPCODE = 4C, no address → 4C 00 00",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P5 – System vs Application Software  (33%)
  // ─────────────────────────────────────────────
  {
    id: "m1-t5",
    priority: 5,
    probability: 33,
    title: "System Software vs Application Software",
    shortTitle: "System vs Application Software",
    module: 1,
    papersCount: 3,
    questions: [
      { year: "Jan/Feb 2020", q: "Define System Software. Distinguish between System Software and Application Software." },
      { year: "Jul/Aug 2022", q: "Distinguish between system software and application software." },
      { year: "Jul 2023",     q: "Differentiate between system software and application software." },
    ],
    sections: [
      {
        heading: "Definitions",
        content:
          "System Software: Programs that manage hardware and provide services to other programs.\n" +
          "Examples: OS, Compiler, Assembler, Loader, Linker, Device Driver.\n\n" +
          "Application Software: Programs that perform specific tasks for end users.\n" +
          "Examples: MS Word, Browser, Game, Banking App.",
      },
      {
        heading: "Differences",
        table: {
          headers: ["Basis", "System Software", "Application Software"],
          rows: [
            ["Purpose",        "Manages hardware & system resources", "Performs specific user tasks"],
            ["Dependency",     "Runs on hardware directly",           "Depends on system software"],
            ["When it runs",   "Runs at boot time / always in background", "Runs when user opens it"],
            ["Language",       "Low-level / C / Assembly",            "High-level languages"],
            ["User interaction","Minimal",                            "High"],
            ["Portability",    "Machine-dependent",                   "Relatively more portable"],
            ["Examples",       "OS, Compiler, Loader, Assembler",     "Word, Browser, VLC, Game"],
          ],
        },
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P6 – Program Relocation  (33%)
  // ─────────────────────────────────────────────
  {
    id: "m1-t6",
    priority: 6,
    probability: 33,
    title: "Program Relocation",
    shortTitle: "Program Relocation",
    module: 1,
    papersCount: 3,
    questions: [
      { year: "Jan/Feb 2019",  q: "What is program relocation? Explain the problem associated with it and their solution." },
      { year: "Jul 2023",      q: "Explain two ways of program relocation in loader." },
      { year: "Feb/Mar 2025",  q: "What is program relocation? Explain one method of handling the same." },
    ],
    sections: [
      {
        heading: "What is Program Relocation?",
        content:
          "When an assembler produces object code, addresses are based on the START address (e.g., 0).\n" +
          "At runtime the OS may load the program at a different address (e.g., 8000h).\n" +
          "Relocation = adjusting all address fields in the object code by:\n\n" +
          "  Relocation Amount = Actual Load Address − Assembled Start Address\n\n" +
          "Problem: Only address fields must change; immediate constants must NOT.",
      },
      {
        heading: "Method 1 — Modification Records (M Records)",
        content:
          "The assembler writes an M record for every field in the object code that contains a relocatable address.\n\n" +
          "M Record Format:\n" +
          "  M | start_address_of_field | length_in_half_bytes\n\n" +
          "Loader action:\n" +
          "  New value = Old value + Relocation Amount\n\n" +
          "Example:\n" +
          "  M 000007 05\n" +
          "  → The 20-bit (5 nibble) field at address 000007 is increased by the load address.",
      },
      {
        heading: "Method 2 — Relocation Bit Map",
        content:
          "A bit string is stored with the object program.\n" +
          "Each bit corresponds to one word of the program.\n" +
          "  Bit = 1 → word contains an address → add relocation amount.\n" +
          "  Bit = 0 → word is data → leave unchanged.\n\n" +
          "Advantage: Compact representation.\n" +
          "Disadvantage: Works only at word granularity; less precise than M records.",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P7 – Control Sections & Program Linking  (33%)
  // ─────────────────────────────────────────────
  {
    id: "m1-t7",
    priority: 7,
    probability: 33,
    title: "Control Sections & Program Linking",
    shortTitle: "Control Sections & Linking",
    module: 1,
    papersCount: 3,
    questions: [
      { year: "Oct 2020",      q: "Briefly explain the concept of control section and program linking." },
      { year: "Jul 2023",      q: "What are control sections? Explain how program linking is done with control section." },
      { year: "Dec 2018",      q: "Explain with an example, how an assembler handles the program that contains multiple control sections." },
    ],
    sections: [
      {
        heading: "Control Section (CSECT)",
        content:
          "A control section is a part of a program that can be loaded and relocated independently.\n" +
          "Each CSECT has its own LOCCTR starting from 0.\n\n" +
          "Directives:\n" +
          "  CSECT  — starts a new control section\n" +
          "  EXTDEF — declares symbols in this section visible to other sections\n" +
          "  EXTREF — declares symbols used here but defined in another section",
      },
      {
        heading: "Example — Two Control Sections",
        code:
          "PROGA    CSECT\n" +
          "         EXTDEF  LISTA         ; LISTA visible outside\n" +
          "         EXTREF  LISTB         ; LISTB defined elsewhere\n" +
          "         ...\n" +
          "         +LDA    LISTB         ; external reference → Format 4\n" +
          "LISTA    WORD    0\n" +
          "\n" +
          "PROGB    CSECT\n" +
          "         EXTDEF  LISTB\n" +
          "         EXTREF  LISTA\n" +
          "         ...\n" +
          "LISTB    WORD    0",
      },
      {
        heading: "Object Program Records for Control Sections",
        table: {
          headers: ["Record", "Purpose"],
          rows: [
            ["H", "Header — one per control section"],
            ["D", "Define — lists symbols defined here and their offsets"],
            ["R", "Refer  — lists external symbols used but not defined here"],
            ["T", "Text   — object code"],
            ["M", "Modify — relocation + external reference adjustments"],
            ["E", "End    — end of control section"],
          ],
        },
      },
      {
        heading: "Program Linking (by the Linker / Linking Loader)",
        content:
          "Pass 1 — Build ESTAB (External Symbol Table):\n" +
          "  Load each CSECT, assign actual addresses.\n" +
          "  Add all EXTDEF symbols to ESTAB with their absolute addresses.\n\n" +
          "Pass 2 — Resolve references:\n" +
          "  For each M record referencing an external symbol:\n" +
          "    Look up symbol in ESTAB → get its address.\n" +
          "    Apply that address to the field in memory.",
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
    ],
  },

  // ─────────────────────────────────────────────
  // P8 – Assembler Directives  (22%)
  // ─────────────────────────────────────────────
  {
    id: "m1-t8",
    priority: 8,
    probability: 22,
    title: "Assembler Directives",
    shortTitle: "Assembler Directives",
    module: 1,
    papersCount: 2,
    questions: [
      { year: "Feb/Mar 2025",  q: "Define assembler directives. Explain these directives: START, END, RESB, RESW, WORD, BYTE, LTORG." },
      { year: "Sep/Oct 2022",  q: "Summarize any six assembler directives along with their functionality." },
    ],
    sections: [
      {
        heading: "Definition",
        content:
          "Assembler directives (pseudo-ops) are instructions to the assembler — they guide the assembly process but do NOT generate machine code (except BYTE and WORD which generate data).",
      },
      {
        heading: "Directives Table",
        table: {
          headers: ["Directive", "Syntax", "Function"],
          rows: [
            ["START",  "name START addr",    "Sets program name and starting address; initializes LOCCTR"],
            ["END",    "END [label]",         "Marks end of source; label = first executable instruction"],
            ["RESW",   "label RESW n",        "Reserves n words (3n bytes); no initialization"],
            ["RESB",   "label RESB n",        "Reserves n bytes; no initialization"],
            ["WORD",   "label WORD n",        "Allocates 1 word (3 bytes) initialized to value n"],
            ["BYTE",   "label BYTE C'str'",   "Allocates bytes initialized to ASCII or hex constant"],
            ["LTORG",  "LTORG",               "Places literal pool at this point in the program"],
            ["EQU",    "sym EQU value",       "Defines symbol equal to value; no memory allocated"],
            ["BASE",   "BASE reg/label",      "Tells assembler to use base-relative addressing with (B)"],
            ["NOBASE", "NOBASE",              "Cancels BASE declaration"],
          ],
        },
      },
      {
        heading: "Example Using All Key Directives",
        code:
          "COPY    START   0         ; program name=COPY, LOCCTR=0\n" +
          "FIRST   STL     RETADR    ; first instruction\n" +
          "        LDA     FIVE      ; load 5\n" +
          "        BASE    LENGTH    ; use B register for base-relative\n" +
          "        LTORG             ; place literal pool here\n" +
          "EOF     BYTE    C'EOF'    ; 3 bytes: 45 4F 46\n" +
          "RETADR  RESW    1         ; reserve 1 word (3 bytes)\n" +
          "LENGTH  RESW    1         ; reserve 1 word\n" +
          "BUFFER  RESB    4096      ; reserve 4096 bytes\n" +
          "FIVE    WORD    5         ; 3-byte value = 000005\n" +
          "        END     FIRST     ; end; start execution at FIRST",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P9 – Literals & Symbol-Defining Statements (22%)
  // ─────────────────────────────────────────────
  {
    id: "m1-t9",
    priority: 9,
    probability: 22,
    title: "Literals & Symbol-Defining Statements",
    shortTitle: "Literals & Symbol Statements",
    module: 1,
    papersCount: 2,
    questions: [
      { year: "Oct 2020",  q: "Explain the concept of literals with examples." },
      { year: "Aug 2024",  q: "Illustrate the following machine independent features: i) Literals ii) Symbol defining statements" },
    ],
    sections: [
      {
        heading: "Literals",
        content:
          "A literal is a constant written directly in the operand field, prefixed by =.\n" +
          "The assembler automatically creates storage for it and uses its address as the operand.\n\n" +
          "Syntax:\n" +
          "  =C'string'  → character constant\n" +
          "  =X'hex'     → hexadecimal constant\n" +
          "  =W'value'   → word constant\n\n" +
          "Example:\n" +
          "  LDA  =C'EOF'    ; assembler allocates 3 bytes for 'EOF', loads their address\n" +
          "  TD   =X'05'     ; assembler allocates 1 byte = 05\n\n" +
          "Without literals, you would need:\n" +
          "  EOF  BYTE  C'EOF'  ...  LDA EOF   (more code, same effect)",
      },
      {
        heading: "Literal Table (LITTAB)",
        table: {
          headers: ["Literal", "Value", "Length", "Address"],
          rows: [
            ["=C'EOF'", "454F46", "3", "1062"],
            ["=X'05'",  "05",     "1", "1065"],
          ],
        },
      },
      {
        heading: "LTORG — Literal Pool Placement",
        content:
          "By default literals are placed at END.\n" +
          "LTORG forces the literal pool to appear at that point.\n" +
          "This keeps literals within PC-relative reach (±2047 bytes).",
      },
      {
        heading: "Symbol-Defining Statements",
        content: null,
      },
      {
        heading: "EQU — Define a Symbol",
        content:
          "Syntax:  symbol EQU value/expression\n\n" +
          "Examples:\n" +
          "  MAXLEN  EQU  4096     ; no memory allocated; MAXLEN = 4096\n" +
          "  BASE    EQU  BUFFER+4096\n\n" +
          "Rules: No forward references allowed in EQU.",
      },
      {
        heading: "ORG — Set Location Counter",
        content:
          "Syntax:  ORG value\n\n" +
          "Sets LOCCTR to a specific value at that point.\n" +
          "Used to define multiple fields within a fixed-layout table.\n\n" +
          "Example:\n" +
          "  SYMTAB   ORG  *            ; * = current LOCCTR\n" +
          "  SYMNAME  RESB  6\n" +
          "  SYMVALUE RESW  1\n" +
          "           ORG  SYMTAB + 14  ; move to next table entry",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P10 – Target Address Numerical  (11%)
  // ─────────────────────────────────────────────
  {
    id: "m1-t10",
    priority: 10,
    probability: 11,
    title: "Addressing Modes — Target Address Numerical",
    shortTitle: "Target Address Numerical",
    module: 1,
    papersCount: 1,
    questions: [
      { year: "Dec 2018", q: "Give the target address for: i) 032600 ii) 03C300 iii) 0310C303. Assume [B]=006000, [X]=000090, [PC]=003000." },
    ],
    sections: [
      {
        heading: "How to Decode a Format 3 Instruction (3 bytes = 6 hex digits)",
        code:
          "Byte 1: upper 6 bits = opcode; bit 1 = n; bit 0 = i\n" +
          "Byte 2: bit 7 = x; bit 6 = b; bit 5 = p; bit 4 = e; bits 3-0 = disp[11:8]\n" +
          "Byte 3: disp[7:0]\n\n" +
          "If p=1: EA = disp + (PC)  — disp is signed 12-bit\n" +
          "If b=1: EA = disp + (B)   — disp is unsigned 12-bit\n" +
          "If x=1: EA += (X)\n" +
          "If e=1: Format 4 — address is 20 bits in bytes 2-4",
      },
      {
        heading: "i) 032600 — Solution",
        code:
          "Bytes: 03  26  00\n\n" +
          "Byte 1: 03 = 0000 0011 → n=1, i=1\n" +
          "Byte 2: 26 = 0010 0110 → x=0, b=0, p=1, e=0, disp[11:8]=0110\n" +
          "Byte 3: 00 = 0000 0000 → disp[7:0]=00000000\n\n" +
          "disp = 0110 0000 0000 = 0x600 (positive)\n" +
          "p=1: EA = 0x600 + [PC] = 0x600 + 0x3000 = 0x3600\n\n" +
          "✅ Target Address = 003600",
      },
      {
        heading: "ii) 03C300 — Solution",
        code:
          "Bytes: 03  C3  00\n\n" +
          "Byte 1: 03 → n=1, i=1\n" +
          "Byte 2: C3 = 1100 0011 → x=1, b=1, p=0, e=0, disp[11:8]=0011\n" +
          "Byte 3: 00 → disp[7:0]=00000000\n\n" +
          "disp = 0011 0000 0000 = 0x300\n" +
          "b=1: base EA = 0x300 + [B] = 0x300 + 0x6000 = 0x6300\n" +
          "x=1: EA = 0x6300 + [X] = 0x6300 + 0x090 = 0x6390\n\n" +
          "✅ Target Address = 006390",
      },
      {
        heading: "iii) 0310C303 — Solution (Format 4)",
        code:
          "Bytes: 03  10  C3  03  (4 bytes → Format 4)\n\n" +
          "Byte 1: 03 → n=1, i=1\n" +
          "Byte 2: 10 = 0001 0000 → x=0, b=0, p=0, e=1 (Format 4!)\n" +
          "Bytes 3-4: C3 03 → address[19:0] = 0000 1100 0011 0000 0011 = 0x0C303\n\n" +
          "e=1: EA = 20-bit address directly = 0x0C303\n\n" +
          "✅ Target Address = 00C303",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P11 – SIC/XE Program Writing  (33%)
  // ─────────────────────────────────────────────
  {
    id: "m1-t11",
    priority: 11,
    probability: 33,
    title: "SIC/XE Program Writing",
    shortTitle: "SIC/XE Program Writing",
    module: 1,
    papersCount: 3,
    questions: [
      { year: "Jan/Feb 2020",  q: "Write a sequence of instruction for SIC/XE to clear a 20-byte string to all blanks." },
      { year: "Jul/Aug 2022",  q: "Write a SIC/XE program to calculate Delta = Alpha + Beta * Gamma - 10." },
      { year: "Jul 2023",      q: "Write a SIC/XE program to copy the string 'SYSTEM SOFTWARE' from STR1 to another string STR2." },
    ],
    sections: [
      {
        heading: "A) Clear 20-byte string to blanks (space = X'20')",
        code:
          "         LDX   ZERO         ; X = 0\n" +
          "         LDA   BLANK        ; A = ASCII space (X'20')\n" +
          "LOOP     STCH  STRING,X     ; STRING[X] = ' '\n" +
          "         TIX   TWENTY       ; X++ ; compare X with 20\n" +
          "         JLT   LOOP         ; if X < 20, repeat\n" +
          "         RSUB               ; done\n" +
          "ZERO     WORD   0\n" +
          "TWENTY   WORD   20\n" +
          "BLANK    BYTE   C' '        ; ASCII space\n" +
          "STRING   RESB   20",
      },
      {
        heading: "B) Delta = Alpha + Beta × Gamma − 10",
        code:
          "         LDA   BETA         ; A = Beta\n" +
          "         MUL   GAMMA        ; A = Beta × Gamma\n" +
          "         ADD   ALPHA        ; A = Alpha + Beta×Gamma\n" +
          "         SUB   TEN          ; A = Alpha + Beta×Gamma − 10\n" +
          "         STA   DELTA        ; Delta = result\n" +
          "         RSUB\n" +
          "ALPHA    WORD   5\n" +
          "BETA     WORD   3\n" +
          "GAMMA    WORD   4\n" +
          "TEN      WORD   10\n" +
          "DELTA    RESW   1",
      },
      {
        heading: "C) Copy string STR1 → STR2 ('SYSTEM SOFTWARE' = 15 chars)",
        code:
          "         LDX   ZERO         ; X = 0\n" +
          "LOOP     LDCH  STR1,X       ; load byte from STR1+X\n" +
          "         STCH  STR2,X       ; store byte to STR2+X\n" +
          "         TIX   LENGTH       ; X++ ; compare with 15\n" +
          "         JLT   LOOP         ; if X < 15, repeat\n" +
          "         RSUB\n" +
          "ZERO     WORD   0\n" +
          "LENGTH   WORD   15\n" +
          "STR1     BYTE   C'SYSTEM SOFTWARE'\n" +
          "STR2     RESB   15",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P12 – Assembler Design Options  (22%)
  // ─────────────────────────────────────────────
  {
    id: "m1-t12",
    priority: 12,
    probability: 22,
    title: "Assembler Design Options (One-Pass / Multi-Pass)",
    shortTitle: "Assembler Design Options",
    module: 1,
    papersCount: 2,
    questions: [
      { year: "Dec 2018",      q: "Write a note on one-pass assembler." },
      { year: "Sep/Oct 2022",  q: "Discuss the need for Multi-pass assembler with suitable example." },
      { year: "Dec 2018",      q: "Outline the features of MASM assembler." },
    ],
    sections: [
      {
        heading: "One-Pass Assembler",
        content:
          "Reads the source program only ONCE.\n\n" +
          "Problem: Forward references — a label is used before it is defined; its address is unknown.\n\n" +
          "Solution (Load-and-Go):\n" +
          "• When a forward reference is found, store 0 as a placeholder.\n" +
          "• Keep a forward-reference list for that symbol.\n" +
          "• When the symbol is eventually defined, back-patch all saved locations.\n\n" +
          "Use: Interactive/development environments; program loaded directly into memory.",
      },
      {
        heading: "Multi-Pass Assembler",
        content:
          "Needed when EQU references form a chain of forward references that two passes cannot resolve.\n\n" +
          "Example:\n" +
          "  BETA   EQU  ALPHA    ; ALPHA not yet defined in Pass 1 → error\n" +
          "  ALPHA  EQU  GAMMA\n" +
          "  GAMMA  EQU  10\n\n" +
          "Solution: Keep making passes until all symbols are resolved, or flag error if cycle detected.",
      },
      {
        heading: "MASM (Microsoft Macro Assembler) Features",
        content:
          "1. Full macro support (nested, conditional macros).\n" +
          "2. High-level constructs: .IF, .ELSE, .WHILE, .REPEAT.\n" +
          "3. Multiple memory models (FLAT, SMALL, LARGE, etc.).\n" +
          "4. Structures (STRUCT) and typed records (RECORD).\n" +
          "5. PROTO and INVOKE for procedure calling conventions.\n" +
          "6. Segment directives: .CODE, .DATA, .STACK.\n" +
          "7. Integrated with the Microsoft Visual C++ toolchain.",
      },
    ],
  },

  // ─────────────────────────────────────────────
  // P13 – Types of Assemblers  (11%)
  // ─────────────────────────────────────────────
  {
    id: "m1-t13",
    priority: 13,
    probability: 11,
    title: "Types of Assemblers",
    shortTitle: "Types of Assemblers",
    module: 1,
    papersCount: 1,
    questions: [
      { year: "Jan/Feb 2019", q: "What are the different types of assemblers and explain the features used in assemblers." },
    ],
    sections: [
      {
        heading: "Types of Assemblers",
        table: {
          headers: ["Type", "Description"],
          rows: [
            ["One-Pass Assembler",    "Single scan; handles forward refs by back-patching"],
            ["Two-Pass Assembler",    "Pass 1: builds SYMTAB. Pass 2: generates object code"],
            ["Multi-Pass Assembler",  "More than 2 passes; resolves chained EQU forward references"],
            ["Cross Assembler",       "Runs on machine A, generates code for machine B"],
            ["Meta Assembler",        "Can assemble for multiple CPU architectures"],
            ["Incremental Assembler", "Re-assembles only changed parts; used in interactive editing"],
            ["Resident Assembler",    "Runs on the same machine for which it generates code"],
          ],
        },
      },
      {
        heading: "Key Features Used in Assemblers",
        content:
          "1. Literals (=C'EOF') — inline constants with auto-allocated storage.\n" +
          "2. EQU / ORG — symbol-defining statements.\n" +
          "3. Expressions — arithmetic in operand field (e.g., BUFFER+4096).\n" +
          "4. Program Blocks (USE) — group sections, reorder in final output.\n" +
          "5. Control Sections (CSECT) — independent linking units.\n" +
          "6. Macros (MACRO/MEND) — parameterized code templates.",
      },
    ],
  },
];
