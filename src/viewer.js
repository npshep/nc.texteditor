import { registerHandler } from '@nextcloud/viewer'
import TextEditor from './TextEditor.vue'

registerHandler({
    id: 'texteditor',

    // the list of mimes your component is able to display
    mimes: [
        "text/plain",
        "text/x-tex",
        "application/cmd",
        "application/javascript",
        "application/json",
        "application/xml",
        "application/x-empty",
        "application/x-msdos-program",
        "application/x-php",
        "application/x-perl",
        "application/x-latex",
        "application/x-text",
        "application/yaml",
    ],

    component: TextEditor
});