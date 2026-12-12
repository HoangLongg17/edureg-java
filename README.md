# edureg-java

Maven-based Java project with a .NET test project used for the Buoi 09 CI exercise.

## Run tests locally

```bash
mvn -B test
dotnet test dotnet/EduReg.Core.Tests/EduReg.Core.Tests.csproj
```

The GitHub Actions workflow at `.github/workflows/ci.yml` runs both test suites on pushes and pull requests and publishes their test and coverage reports as Actions artifacts.

## Buoi 10 — Swag Labs smoke tests

The Playwright TypeScript suite is in `buoi10/swag-labs-smoke`. It contains eight smoke cases with Login, Inventory, Cart and Checkout Page Objects. Run it locally with:

```bash
cd buoi10/swag-labs-smoke
npm ci
npx playwright install chromium firefox webkit
npx playwright test
npx playwright show-report
```

The workflow at `.github/workflows/playwright.yml` runs Chromium, Firefox and WebKit on pushes and pull requests that change the smoke suite and uploads each HTML report and test artifacts. `SMOKE_USER=problem_user` (PowerShell: `$env:SMOKE_USER='problem_user'`) reruns applicable flows with the demo account's known defects.

The discount calculator and parameterized JUnit 5 examples for Buoi 10 question 4 are in `buoi10/discount-solution`.
