# Design team kit

## In Claude Code (your repo)
1. Copy the `.claude/` and `design-team/` folders into the root of your repo.
2. Open Claude Code in the repo.
3. Type: `/assemble One Key overview`

The agents (`interviewer`, `case-study-writer`, `skeptic`, `panel-reviewer`) live in `.claude/agents/`. `/assemble` makes your main Claude Code session the lead and runs them in order. You can also call one directly, for example: "Use the skeptic on the One Key case study."

Interview answers are saved in `design-team/notes/`. The scoring rubric is `design-team/rubric.md`.

## In a Claude chat or Project
Use `chat-version.md`. Paste it into a Project's custom instructions, or into the start of a chat, then say: `design team assemble: One Key overview`.
