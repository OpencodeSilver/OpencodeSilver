Set shell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
scriptDir = fso.GetParentFolderName(WScript.ScriptFullName)
repoRoot = fso.GetParentFolderName(scriptDir)
shell.CurrentDirectory = repoRoot
shell.Run "cmd.exe /c set ""ELECTRON_RUN_AS_NODE="" && set ""OPENCODESILVER_DISABLE_PWA_DEV=1"" && bun run electron:dev", 0, False
