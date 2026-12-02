<template>
	<AceEditor
		v-if="sourceContent"
		v-model="content"
		@init="editorInit"
		lang="javascript"
		theme="monokai"
		width="100%"
		height="100%"
		:options="{
			fontSize: 14,
			highlightActiveLine: true,
			showLineNumbers: true,
			tabSize: 2,
			showPrintMargin: false,
			showGutter: true,
		}"
		:commands="[
			{
				name: 'save',
				bindKey: { win: 'Ctrl-s', mac: 'Command-s' },
				exec: dataSubmit,
				readOnly: true,
			},
		]"
	/>
</template>

<script>
import axios from '@nextcloud/axios'
import AceEditor from 'vuejs-ace-editor';

export default {
	name: 'TextEditor',

	components: {
		AceEditor
	},

	props: {},

	data () {
		// start with empty file
		return {
			content: '',
		}
	},

	computed: {
		src () {
			return this.source ?? this.davPath
		},
	},

	asyncComputed: {
		async sourceContent () {
			if (!this.src) {
				return ''
			}
			const response = await axios.get(this.src);
			if (response.status == 200) {
				this.content = response.data;
				this.doneLoading();
				return response.data;
			} else {
				this.doneLoadingError(response.statusText);
				return '';
			}
		},
	},

	watch: {

	},
	methods: {
		// file loaded successfully
		doneLoading() {
			const hasContent = 'content' in this && this.content !== null && this.content.length > 0;
			this.$emit('state-change', {
				status: hasContent ? 'loaded' : 'loaded-empty',
				loaded: true,
				empty: !hasContent,
				readOnly: true,
				error: null,
			});
			this.$emit('update:loaded', true)
		},

		// error loading file
		doneLoadingError(error) {
			this.$emit('state-change', {
				status: 'load-error',
				loaded: false,
				empty: true,
				readOnly: true,
				error: error,
			});
		},

		dataSubmit () {
			return axios.put(this.src, this.editor.getValue());
		},
		editorInit: function (editor) {
			// save a reference to the editor for later
			this.editor = editor;
			// require('brace/ext/language_tools') //language extension prerequsite...
			// require('brace/mode/html')
			// require('brace/mode/javascript')    //language
			// require('brace/mode/less')
			// require('brace/theme/monokai')
			// require('brace/snippets/javascript') //snippet
		}
	},
}
</script>

<style scoped lang="scss">

</style>
