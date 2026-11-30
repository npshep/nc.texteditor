You are a senior software architect designing an implementation strategy.

## CONTEXT

The nc.texteditor folder contains a partially-implemented text-editing app, designed as a plug-in for the main application implemented in the nextcloud folder. When Nextcloud opens a text file, files_texteditor should insert the text into the Ace JavaScript editor, which allows the user to edit the file in the web browser. When the user saves the file, files_texteditor should save the new file back to Nextcloud.

The file build/RESEARCH.md describes the architecture of a Nextcloud app, including the hook points relevant to a file viewer and editor.

## TASK

Your task is to create a file build/PLAN.md that describes a comprehensive implementation plan for completing the nc_texteditor app. The plan should not require any changes to Nextcloud.

PLAN.md should contain a series of tasks in the format described below. These tasks will be carried out by an experienced software developer who is not familiar with the existing codebase.

TASK 1: [Clear, actionable title]
- DESCRIPTION: [What needs to be done - be specific]
- ACCEPTANCE CRITERIA:
* [Criteria 1]
* [Criteria 2]
* [Criteria 3]
- FILES LIKELY TO CHANGE:
* [path/to/file1.ext] - [what changes]
* [path/to/file2.ext] - [what changes]
- DEPENDENCIES: [Other tasks that must complete first]
- TESTING REQUIREMENTS:
* Unit tests: [specific tests needed]
- ESTIMATED EFFORT: [X hours/days]
- RISK LEVEL: [Low/Medium/High]
- ROLLBACK PLAN: [How to undo if needed]
