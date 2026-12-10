; Limber Windows installer (per-user, no admin rights). Build from the repo root:
;   makensis /DVERSION=1.2.0 installer\windows.nsi
Unicode true
!include "MUI2.nsh"
!ifndef VERSION
  !define VERSION "0.0.0"
!endif
Name "Limber"
OutFile "..\dist\Limber-Windows-Setup.exe"
InstallDir "$LOCALAPPDATA\Programs\Limber"
RequestExecutionLevel user
SetCompressor /SOLID lzma
!define MUI_ICON "..\build\icon.ico"
!define MUI_UNICON "..\build\icon.ico"
!define MUI_WELCOMEPAGE_TITLE "Limber desk breaks ${VERSION}"
!define MUI_WELCOMEPAGE_TEXT "Limber reminds you to take short stretch and movement breaks during the working day.$\r$\n$\r$\nIt sits in the system tray, starts with Windows, and installs just for you. No admin rights needed.$\r$\n$\r$\nIf an older version of Limber is installed, this replaces it and keeps your settings."
!define MUI_FINISHPAGE_RUN "$INSTDIR\Limber.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Open Limber now"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "English"
VIProductVersion "${VERSION}.0"
VIAddVersionKey /LANG=${LANG_ENGLISH} "ProductName" "Limber"
VIAddVersionKey /LANG=${LANG_ENGLISH} "FileDescription" "Limber desk breaks installer"
VIAddVersionKey /LANG=${LANG_ENGLISH} "FileVersion" "${VERSION}"
VIAddVersionKey /LANG=${LANG_ENGLISH} "LegalCopyright" "2026 jthenerd"

!define UNKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\Limber"

Section "Install"
  nsExec::Exec 'taskkill /F /IM Limber.exe'
  Sleep 800
  SetOutPath "$INSTDIR"
  File /r "..\dist\win-unpacked\*.*"
  WriteUninstaller "$INSTDIR\Uninstall Limber.exe"
  CreateShortCut "$SMPROGRAMS\Limber.lnk" "$INSTDIR\Limber.exe" "" "$INSTDIR\Limber.exe" 0
  CreateShortCut "$DESKTOP\Limber.lnk" "$INSTDIR\Limber.exe" "" "$INSTDIR\Limber.exe" 0
  WriteRegStr HKCU "${UNKEY}" "DisplayName" "Limber"
  WriteRegStr HKCU "${UNKEY}" "DisplayIcon" "$INSTDIR\Limber.exe"
  WriteRegStr HKCU "${UNKEY}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${UNKEY}" "Publisher" "jthenerd"
  WriteRegStr HKCU "${UNKEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UNKEY}" "UninstallString" '"$INSTDIR\Uninstall Limber.exe"'
  WriteRegDWORD HKCU "${UNKEY}" "NoModify" 1
  WriteRegDWORD HKCU "${UNKEY}" "NoRepair" 1
SectionEnd

Section "Uninstall"
  nsExec::Exec 'taskkill /F /IM Limber.exe'
  Sleep 800
  Delete "$SMPROGRAMS\Limber.lnk"
  Delete "$DESKTOP\Limber.lnk"
  DeleteRegValue HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "app.limber.deskbreaks"
  DeleteRegValue HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "electron.app.Limber"
  DeleteRegValue HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "Limber"
  DeleteRegKey HKCU "${UNKEY}"
  RMDir /r "$INSTDIR"
SectionEnd
