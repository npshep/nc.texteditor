# Nick's list of things to do

## Build

- update vulnerable dependencies as per nps audit
- sass deprecation warnings
- npm deprecation warnings (mostly caused by vue@8.42.0)
- webpack file size warning
- do we need webpack at all?
- update viewer to @nextcloud/viewer for Nextcloud 36
- create an installation build target

## Editor features

- "save" button
- check save before close
- set editor mode according to MIME type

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
