# Source excerpt — task acceptance, conversation webmobile-seed-principal (claude.ai web session)

Conversation: webmobile-seed-principal
Venue: claude.ai-web
Date: 2026-12-20

---

**User:**

pull from main. then inspect the web mobile seed for principal setting. I am working in another project and LLM (belatedly) realized there's no principal set

---

**User:**

task-authority-mechanism

---

**Claude:**

**Proposed fix (`review: proposed`).** Add one step to the seed's loop, folded into the binding ask so it costs no extra turn:

> **Establish the acting principal.** If the backend repo has `.konspekt/instance/authority/principals.md`, the binding ask also asks which declared human principal I am, and offers the last checkpoint row's `by` as the default. The conversation records its own agent principal id from the same file. It writes the human id as `by` on acceptance and checkpoint rows, and the agent id on proposal rows. Before any `sync`/`persist` it checks that the human principal holds a grant in force on the scope that applies (`AUTHORITY.md` § Enforcement), and it refuses if not. With no `principals.md`, it skips this step.

I'd track that as a new task, `task-webmobile-seed-principal`, under `task-authority-mechanism`. It would be linked by a proposed edge that I'm holding in this chat until you accept it.

**Open items**

1. Accept `task-webmobile-seed-principal` and the edge, then `persist`. If you do, I'll edit `setup/WEBMOBILE_SEED.md` in the same commit, signed off. You can also reword the proposed step first.
2. Which agent principal id should a web conversation record? `claude` is the existing row. A separate id per venue, such as `claude-web`, would let you tell web writes from CLI writes in `by`, at the cost of new rows in `principals.md`.
3. `task-authority-not-scaffolded` says the Claude Code hooks read `KONSPEKT_PRINCIPAL`, but neither hook in `.claude/hooks/` references it. Either that task's text is wrong or the hooks are missing the check. Decide which.
4. This Project's own instructions slot still holds the literal `<owner>/<repo>` placeholder. Replace it with `finos-labs/konspekt`. That's a setting change only you can make.

---

**User:**

I fixed 4. accept 1. 2. ok 3. the hooks are missing
