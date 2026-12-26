# test build, then put the test helpers back (build.py empties dist)
$env:PYTHONUTF8 = '1'
$r = Split-Path $PSScriptRoot -Parent
Push-Location $r
python tools\build.py test
Pop-Location
Copy-Item "$PSScriptRoot\econ_test.js", "$PSScriptRoot\story_test.js", "$PSScriptRoot\story_sim.js", "$PSScriptRoot\sim.js", "$PSScriptRoot\party_test.js" "$r\dist\test" -Force
