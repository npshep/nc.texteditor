# Nick's list of things to do

## Build

- update vulnerable dependencies as per nps audit
- sass deprecation warnings
- npm EBADENGINE warnings
- webpack file size warning
- update viewer to @nextcloud/viewer for Nextcloud 36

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

- dataSubmit() should handle failed PUT request
- dateSubmit() should give feedback on progress of file saving
- empty files can't be loaded
- check that read-only files are not editable and a visual signal is given by the editor
- behaviour of shared files has not been tested
