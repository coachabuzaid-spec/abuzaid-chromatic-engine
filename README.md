# abuzaid-chromatic-engine
Coach Abuzaid Open Source Labs — Experimental public alpha. Not production-ready.

Deterministic sRGB color parsing and WCAG contrast helpers

Supports #RGB and #RRGGBB opaque sRGB only. Implements relative luminance and contrast ratio for opaque color pairs; alpha compositing, gradients, font size and actual rendered UI require separate evaluation. Threshold helpers do not certify full WCAG conformance.

Run npm test (Node.js 20+). No runtime dependencies. Review documentation, licenses, security and test coverage before a stable release.

## Release status
This repository is an early open-source preview by Coach Abuzaid Open Source Labs. The current functionality is deliberately limited to the documented scope. Passing unit tests is not evidence of clinical safety, security certification, browser compatibility or production readiness. The previous alpha.2 is published on npm; alpha.3 publication is pending. No guarantees are made.

## License and attribution
Source code is licensed under Apache-2.0; see LICENSE and NOTICE. The Coach Abuzaid name and branding are not licensed for implying endorsement. Project website: https://coachabuzaid.uk.

## Alpha.3 changes
Enforces explicit boolean text-size classification; extends contrast reference and threshold checks.
