<template>
	<AceEditor
		v-if="sourceContent"
		v-model="content"
		width="100%"
		height="100%"
		@init="editorInit" />
</template>

<script>
import axios from '@nextcloud/axios'
import AceEditor from 'vue2-ace-editor'

export default {
	name: 'TextEditor',

	components: {
		AceEditor,
	},

	props: {},

	emits: [
		'update:errored',
		'update:loaded',
		'update:loaded-empty',
	],

	data() {
		// start with empty file
		return {
			content: '',
		}
	},

	computed: {
		src() {
			return this.source ?? this.davPath
		},
	},

	asyncComputed: {
		async sourceContent() {
			if (!this.src) {
				return ''
			}
			try {
				const response = await axios.get(this.src)
				this.content = response.data
				this.doneLoad()
				return response.data
			} catch (error) {
				this.doneLoad(error)
				return ''
			}
		},
	},

	watch: {

	},

	methods: {
		// file loaded; TODO: handle errors
		doneLoad(error = null) {
			if (error === null) {
				const hasContent = 'content' in this && this.content !== null && this.content.length > 0
				this.$emit(hasContent ? 'update:loaded' : 'update:loaded-empty', true)
			} else {
				this.$emit('update:errored', error.message)
			}
		},

		doSave() {
			return axios.put(this.src, this.editor.getValue())
		},

		editorInit: function(editor) {
			// save a reference to the editor for later
			this.editor = editor

			// configure theme and editor behaviour
			editor.setTheme('ace/theme/monokai')
			editor.setOptions({
				fontSize: 14,
				highlightActiveLine: true,
				showGutter: true,
				showLineNumbers: true,
				showPrintMargin: false,
				tabSize: 2,
			})

			// add "save" command
			editor.commands.addCommand({
				name: 'Save',
				bindKey: { win: 'Ctrl-s', mac: 'Command-s' },
				exec: this.doSave,
				readOnly: false,
			})
		},
	},
}
</script>
