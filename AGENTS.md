# Development rules

Inspect and preserve existing work and source assets. Work in coherent batches. Maintain canonical dog, media and editorial records in shared/data; do not invent facts or duplicate records. Keep property-specific presentation local and extract only genuinely reusable components. Preserve design fidelity; reference imagery is not a webpage background or proof of real dog photography. Planned routes and functionality must not be represented as completed. Do not deploy or create infrastructure without authorization. `dist/` is generated only.

## Canonical dog display order

Default dog listings and dog-associated pack galleries use ascending `displayOrder` from `shared/data/dogs.json` via the shared ordering utilities: Hercules, Ginger, Coco, Brutus, Cookie. Apply this convention across properties and variations, including profile navigation. Preserve explicit user-selected sorts and intentional chronological timelines or memorial collections. Do not infer order from IDs, filenames, or record position.

Owner-supplied photographs explicitly provided for website inclusion are approved for use unless the owner says otherwise. Preserve explicit privacy restrictions and keep internal files out of the build.

## Automated development and release protocol

- GitHub main is the canonical integration source. Inspect its current head, relevant source, registries and assigned paths before each batch. Preserve dirty local work, unrelated remote changes and existing property routes. Never reset to historical baselines or force-push.
- Read-only inspection is permitted. Local-only authorization permits local edits, builds and previews only. An explicitly authorized release permits the scoped source integration, commit, push and existing Vercel deployment when included in that authorization. Do not infer permission for external writes, publishing, paid actions, new infrastructure or subsequent batches from a local-only or advisory request.
- Reconcile compatible changes against latest main; serialize shared registry, build-script, canonical-data and root-routing changes. Stop on unresolved conflicts or competing owner decisions. Stage only authorized paths; combine related changes into one meaningful commit where practical. Squash only unpublished temporary commits or explicitly authorized PRs; never rewrite published main history.
- Prefer direct-to-main for authorized releases. No routine PR, extra approval checkpoint or duplicate deployment. Use a non-forced, expected-head update when available. If the remote advances unexpectedly, preserve work and stop on a failed external write.
- Run npm run check locally when execution is available. Vercel runs the same build and validation command as its production build; do not add redundant CI workflows or trigger a second deployment. Verify the exact released commit, deployment status and relevant production routes where accessible. Report actual results and limitations; never claim unrun tests or a successful deployment without evidence.

## Autonomous resolution protocol

Infer, implement, validate, patch and proceed within the authorized batch. Resolve minor ambiguity using current source, approved designs and canonical records. Locate existing assets, correct broken references, reuse existing functionality, reconcile compatible edits and fix scoped local build or layout defects without another approval. Defer optional missing assets rather than fabricate facts or regenerate paid artwork.

Allow at most two focused local correction passes for recoverable defects, then report the blocker. This allowance does not authorize retries of failed external writes, deployments or credit-consuming tools: diagnose unexpected external failures and stop. Stop for conflicting owner decisions, unsafe merges, destructive changes, privacy concerns, scope expansion, additional paid actions or infrastructure. Never silently invent family history or override explicit restrictions.

At batch completion report changed paths, inferred decisions, validation results, commit SHA when applicable, deployment status and URL when verified, and remaining blockers. Keep reporting proportional to the work.
