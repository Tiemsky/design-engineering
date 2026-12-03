# Product Design Contract

This file governs this application's visual and interaction design. Read it with AGENTS.md before interface work. Replace unknowns with explicit questions, not invented brand decisions. Record owner, status, version and evidence. The toolkit supplies defaults; this contract supplies project context. Existing user authorization and higher-level instructions still apply.

Contract owner:
Version / reviewed date:
Status: draft / accepted
Evidence and approved source references:

## Product identity

Product:
Domain:
Target audience:
Primary user objective:
Primary business objective:

## Design direction

Brand personality:
Visual tone:
Information density:
Primary interaction model:

## Color system

Canvas:
Surface:
Elevated surface:
Primary text:
Secondary text:
Muted text:
Brand accent / on-accent:
Focus:
Success:
Warning:
Error:
Information:
Border / disabled:
Light and dark theme token source:
Verified foreground/background pairs:

## Typography

Heading family:
Body family:
Numeric family:
Typography scale:
Language coverage, fallback and text-scaling requirements:

## Layout

Spacing scale:
Grid system:
Container widths:
Responsive strategy:
Border radius scale:
Elevation strategy:

## Components

Component library:
Icon library:
Form conventions:
Table conventions:
Navigation conventions:
Feedback conventions:
Applicable loading, empty, error, success, permission, disabled, focus and selected states:

## Accessibility

Target: WCAG 2.2 AA
Keyboard requirements:
Reduced-motion policy:
Screen reader requirements:
Native platform requirements, if applicable:

## Anti-pattern policy

Disallowed patterns (with contextual impact or violated requirement):
Discouraged patterns (with rationale):
Approved exceptions (scope, evidence, owner and review date):

Do not blacklist gradients, bento, rounded corners or popular fonts merely because they are common. Never infer AI authorship from appearance.

## Trust requirements

Required legal pages (confirm jurisdiction and actual data/tracking behavior):
Support channels:
Data protection requirements:
Product authenticity requirements:
Approved sources for claims, prices, testimonials and demonstrations:

## Validation

Minimum quality score: 85
Blockers allowed: 0
Major findings: review required; unresolved verified majors prevent approval
Required viewport tests:
Required interaction tests:
Required states, themes, roles and locales:
Performance budgets and measurement environment:
Quality policy file: design-quality.json
Browser test plan:
Static audit configuration:
Independent review requirement for substantial changes:

Synchronize thresholds and declared checks into design-quality.json using the toolkit's rules/quality.yaml as a starting point. The CLI does not parse this prose automatically. Missing required evidence prevents approval even with a high score. Not-applicable checks need documented, reviewed justification.

## Design decisions

Record significant decisions and their rationale in DESIGN-DECISIONS.md, including alternatives, sources, user impact and validation evidence. Distinguish confirmed information, inferences and unknowns.

## Change policy

Do not modify brand identity, typography, component libraries or core navigation without a documented reason and appropriate approval. Approval already present in the user's authorized scope remains valid; do not request it again. If authorization is absent for a consequential direction change, prepare the proposed contract diff and evidence for review before changing that direction.

Design-only tasks must preserve business logic, API contracts, authorization policies and backend behavior. Auditors/reviewers report findings without silently modifying production code. Record approved contract changes, owner, date and affected checks before implementation.
