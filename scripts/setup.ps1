$ErrorActionPreference = 'Stop'
function Run { param([scriptblock]$Command) & $Command; if ($LASTEXITCODE -ne 0) { throw "Commande en erreur ($LASTEXITCODE)" } }
$source = Split-Path -Parent $PSScriptRoot
$parent = Split-Path -Parent $source
Set-Location $parent
if (Test-Path 'CookNoteApp') { throw 'CookNoteApp existe déjà. Renommez-le avant de recommencer.' }
Run { npx.cmd --yes @react-native-community/cli@15.0.1 init CookNoteApp --version 0.76.9 --skip-install --skip-git-init }
Set-Location CookNoteApp
Copy-Item "$source\src" . -Recurse -Force
Copy-Item "$source\assets" . -Recurse -Force
Copy-Item "$source\scripts" . -Recurse -Force
Copy-Item "$source\App.tsx","$source\babel.config.js","$source\tsconfig.json","$source\README.md","$source\CHECKLIST.md" . -Force
Run { npm.cmd install --save-exact zustand@5.0.3 react-native-mmkv@3.2.0 @react-navigation/native@7.0.14 @react-navigation/native-stack@7.2.0 @react-navigation/bottom-tabs@7.2.0 react-native-screens@4.6.0 react-native-safe-area-context@5.1.0 react-native-vision-camera@4.6.4 react-native-image-picker@7.2.3 react-native-fs@2.20.0 react-native-bootsplash@6.3.3 react-native-quick-crypto@0.7.17 }
Run { npm.cmd install --save-dev babel-plugin-module-resolver@5.0.2 }
Run { npx.cmd react-native-bootsplash generate assets/images/logo.png --platforms=android,ios --background=256747 --logo-width=120 }
Run { node scripts/configure-native.cjs }
Run { node scripts/icons.cjs }
Run { npx.cmd tsc --noEmit }
Write-Host 'Sources installées. Ouvrez un émulateur Android, puis npm start et npm run android dans deux terminaux.'
