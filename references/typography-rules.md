# Typography decisions

Document each role's family/fallback, size, line height, weight, tracking and use. Prefer relative web units and content-driven containers. Examples such as a 16px body or 45–80 characters per line are starting hypotheses, not universal requirements; device, script and task affect readability.

Validate supported scripts, diacritics, RTL and fallback behavior. Avoid image-based text and preserve semantic heading order. For dense data test tabular numerals, decimal alignment, identifiers, negative values and currency without reducing critical text to illegibility.

Test real content at user zoom and text spacing, with a font unavailable and with long localized labels. Do not fix layout by clipping essential labels or disabling zoom. Record payload and layout-shift effects when introducing fonts. Retain the existing family if it satisfies intent and constraints.
