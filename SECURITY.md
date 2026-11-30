# Security Policy

## Supported Versions

Security updates are provided for the current major release line:

| Version | Supported |
| :--- | :---: |
| `1.x` (`>= 1.0.1`) | :white_check_mark: |
| `< 1.0.1` | :x: |

## Reporting a Vulnerability

Please **do not** report security vulnerabilities through public GitHub Issues or Discussions.

Instead, please report them privately using GitHub's **Private Vulnerability Reporting**:

- https://github.com/redcamel/RedDokia/security/advisories/new

When reporting, please include:
- A brief description of the vulnerability and its potential impact
- Minimal reproduction steps or a proof-of-concept
- Affected RedDokia version and browser/framework environment

We will acknowledge receipt and follow up as soon as possible to coordinate a fix and disclosure.

## Content Security Policy (CSP) Note

RedDokia does not use `eval` or `new Function`. For strict CSP environments, pass `injectStyles: false` and load `reddokia/style.css` statically, or configure a `styleNonce` option.
