# edureg-java

Maven-based Java project with a .NET test project used for the Buoi 09 CI exercise.

## Run tests locally

```bash
mvn -B test
dotnet test dotnet/EduReg.Core.Tests/EduReg.Core.Tests.csproj
```

The GitHub Actions workflow at `.github/workflows/ci.yml` runs both test suites on pushes and pull requests and publishes their test and coverage reports as Actions artifacts.
