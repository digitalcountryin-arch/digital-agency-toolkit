# digital-agency-toolkit

[![Tests](https://github.com/digitalcountryin-arch/digital-agency-toolkit/actions/workflows/tests.yml/badge.svg)](https://github.com/digitalcountryin-arch/digital-agency-toolkit/actions/workflows/tests.yml)

Calculate ROI, conversion rates and build UTM campaign URLs.

## Status
Early experimental prototype by Digital Country.

## Usage
Use Node 22.6+ and import functions from toolkit.ts. A browser dashboard and advertising CSV export are available.

## Tests
Run `node --experimental-strip-types test.ts` from the repository root.

## Contributing
Submit reproducible issues and tested pull requests. Never include client data or secrets.

## License
See LICENSE.

## Browser dashboard

Run `python3 -m http.server 8000 --bind 127.0.0.1` and open http://127.0.0.1:8000. Includes ROI, conversion rate, CPL, ROAS, daily budget and CSV export. Run `node --experimental-strip-types ads.test.ts` for additional module tests. Browser behavior has not been end-to-end verified.
