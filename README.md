# abuzaid-chromatic-engine
Coach Abuzaid Open Source Labs — Stable Node.js API for the limited documented scope.

Deterministic sRGB color parsing and WCAG contrast helpers

Supports #RGB and #RRGGBB opaque sRGB only. Implements relative luminance and contrast ratio for opaque color pairs; alpha compositing, gradients, font size and actual rendered UI require separate evaluation. Threshold helpers do not certify full WCAG conformance.

Run npm test (Node.js 20+). No runtime dependencies. Review integration requirements before production use.

## Release status

Opaque sRGB hex parsing, luminance and contrast arithmetic using WCAG 2.2 definitions. Does not assess rendered text size, transparency, gradients or full accessibility conformance. Reference: https://www.w3.org/TR/WCAG22/ and https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html

Scope: stable public functions for the narrow documented API, not a certification of a complete application or independent security or clinical validation. Source logic unchanged from qualified alpha.3. Tested on Windows, Linux and macOS with Node 20, 22 and 24; Node 20 is a legacy compatibility test, use a currently supported runtime. Browser smoke checks on Chrome and Edge only; no claim of native device support.

Qualification: https://github.com/coachabuzaid-spec/abuzaid-intelligent-training-system/actions/runs/47681002368

Local source screening, artifact integrity and targeted adversarial checks passed. Future changes will follow semantic versioning for the documented API. No production guarantees. Use bounded inputs; callers own security boundaries and integration testing.

Installation from this GitHub release: npm install https://github.com/coachabuzaid-spec/abuzaid-chromatic-engine/releases/download/v1.0.0/abuzaid-chromatic-engine-1.0.0.tgz
Registry publication is separate and not yet confirmed.


## License and attribution
Source code is licensed under Apache-2.0; see LICENSE and NOTICE. The Coach Abuzaid name and branding are not licensed for implying endorsement. Project website: https://coachabuzaid.uk.

## Alpha.3 changes
Enforces explicit boolean text-size classification; extends contrast reference and threshold checks.

## 1.1.0-beta.1: auditPalette. Batch audit of explicit opaque foreground/background pairs, WCAG text thresholds and monochrome suggestions for failing pairs. Not a site-wide accessibility certification; font size, compositing and interaction need independent review.

## Practical example: readable design tokens

Import auditPalette from the released package. Submit a text/background pair with foreground #888888 and background #888888: the ratio is 1:1 and fails AA. The result suggests an opaque black or white foreground with a qualifying ratio. This checks explicit opaque pairs only, not an entire website or composited imagery.
## Release candidate 1.1.0-rc.1
Adds reproducible seeded property tests. Runtime implementation unchanged from beta. Prior stable release remains available. No production or clinical certification.

## Scoped 1.1.0 release preparation
Tested on Node 22 and 24. Stable means the documented API scope only; not clinical, accessibility or production-site certification. Release is distributed as a GitHub archive, not an npm registry publication. Existing v1.0.0 remains available for rollback.
