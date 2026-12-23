$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot\..\..\..\..

npm run typecheck
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npm test
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npx bddgen
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npx playwright test --list

exit $LASTEXITCODE
