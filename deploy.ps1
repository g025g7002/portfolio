# 一键部署:右键 → 使用 PowerShell 运行,或在终端执行 ./deploy.ps1
# 会把当前所有改动提交并推送到 GitHub,Pages 约 1 分钟后自动更新
param(
  [string]$Message = "update portfolio content"
)

Set-Location $PSScriptRoot
git add -A
if (-not (git diff --cached --quiet)) {
  git commit -m $Message
  git push
  Write-Host "`n已推送,约 1 分钟后生效: https://g025g7002.github.io/portfolio/" -ForegroundColor Green
} else {
  Write-Host "`n没有改动需要部署" -ForegroundColor Yellow
}
pause
