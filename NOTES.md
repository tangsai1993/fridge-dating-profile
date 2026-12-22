# Design notes — Fridge dating profile

A fridge writing the profile should judge the owner by what is actually
inside it. The three mustards say "collector, not finisher"; the mystery
container from October is the shared shame every reader recognises; and
the wilted spinach that "has seen things" gives the owner a past instead
of a list of hobbies. Each clause asks the match for a different virtue —
follow-through, forgiveness, and loyalty — which is what makes it read
like a real dating profile rather than three fridge jokes in a row.

Alternatives considered: leading with the leftovers as "meal-prep
enthusiast" (too flattering for a fridge to write), and a red-flags list
format (breaks the one-line flow). The seeking-someone frame keeps it in
profile voice from the first word.

Implementation: pure Node `main.ts`, no dependencies. Writes the line to
`entry.txt` under `MAKEFUN_OUTPUT_DIR` (creating the directory if needed)
and prints the same line to stdout.
