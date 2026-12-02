param(
  [string]$Key = $env:INDEXNOW_KEY,
  [string]$File = "",
  [switch]$DryRun,
  [Parameter(ValueFromRemainingArguments=$true)]
  [string[]]$Urls
)

$ScriptPath = Join-Path $PSScriptRoot "submit.mjs"
$NodeArgs = @($ScriptPath)

if ($Key) { $NodeArgs += @("--key", $Key) }
if ($File) { $NodeArgs += @("--file", $File) }
if ($DryRun) { $NodeArgs += "--dry-run" }
if ($Urls) { $NodeArgs += $Urls }

node @NodeArgs
exit $LASTEXITCODE
