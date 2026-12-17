# Additions for claude-home/CLAUDE.md (two-PC setup, 17 Dec 2026)

## 1. Replace every hard-coded path

Replace `C:\Users\DandeKlerk\Downloads\Sheets Code 1\LightRain` (and any other
`C:\Users\DandeKlerk\Downloads\Sheets Code 1\...` path) with the synced Drive
location, e.g. `<DRIVE>\Sheets Code 1\LightRain`.

Set `<DRIVE>` to the real synced path once, here: `__________`

## 2. Add under "Where new work starts"

## Two PCs (Dan's rule, 17 Dec 2026)
Dan works on two PCs, both signed in to the same Google accounts and both using
the synced Drive folder as the single home for Sheets Code 1, claude-home,
handoffs and memory.
- **Work PC**: mostly work. **PS PC** (the old PC): mostly PS. Either PC can do
  either, so never assume a thread belongs to the PC it is running on.
- Always work from the synced Drive paths, never a local copy outside Drive.
  If a path from an old handoff or note says `C:\Users\DandeKlerk\Downloads\...`,
  map it to the same place under the synced Drive folder.
- Paths can differ per PC, so resolve them from the Drive root instead of
  hard-coding a drive letter or username.

## 3. Add to "Wrap it up", after the Streams step (as step 3b)

3b. **Threads.** Add or update this thread's row in the **Threads** tab of the
LightRain "Dashboard" sheet `1b6HTwZQ_TpW1bzRFwxMpaunWRBfCmgINAf-O-FEtYh4`.
- Columns: Thread (the thread name without "WRAPPED:"), Stream, Device
  (Work PC / PS PC / Cloud: the one you are on now), Status (Open / Wrapped /
  Parked), Handoff file (path under the Drive root), Last updated (`d mmmm yyyy`),
  Next step, Thread ID (`H` + 9 random hex characters), Notes.
- First look for an existing row for this thread (match Thread or Thread ID)
  and update that row. If there is none, **append** a row (Sheets append,
  starting at `Threads!A1`). Never write to a row number you worked out
  yourself. Read the row back afterwards to check it.
- Wrapping a thread sets its Status to Wrapped. Dan can set Parked by hand.

## 4. Add a new section: "Continue a thread"

## Continue a thread (Dan's rule, 17 Dec 2026)
When Dan says "continue <thread>", "pick up <thread>", or "what's open":
1. Read the **Threads** tab of the Dashboard sheet. For "what's open", list the
   rows with Status Open or Parked, newest first, with Stream, Device and Next step.
2. For a named thread, open its Handoff file and the matching memory notes, and
   carry on from there. Say which device the thread was last on.
3. If the handoff is older than the last change to the project's files, say so
   and check the files before relying on it.
4. A thread's chat history stays on the PC it ran on. The handoff and notes are
   what carry it across, so ask Dan to say "Wrap it up" before switching PCs.
