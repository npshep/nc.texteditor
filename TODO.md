# Nick's list of things to do

## Build

- update vulnerable dependencies as per npm audit
- npm deprecation warnings (mostly caused by vue@8.42.0)
- update viewer to @nextcloud/viewer for Nextcloud 36 (see https://nextcloud-libraries.github.io/nextcloud-viewer/)
- create an installation build target

## Editor features

- "save" button
- check save before close

## App features

- add "new text file" to Files app menu

## Code structure

- check for code duplication in the two FileHandlingController classes
- update unit tests

## Known bugs

- doSave() should handle a failed PUT request
- doSave() should give feedback on progress of file saving
- empty files can't be loaded
- check that read-only files are not editable and a visual signal is given by the editor
- behaviour of shared files has not been tested
- loading the theme and mode doesn't work
