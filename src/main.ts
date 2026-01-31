import { Editor, MarkdownView, Notice, Plugin } from 'obsidian';
import { EditorView } from '@codemirror/view';
import { Text } from '@codemirror/state';
import { dedent } from 'text';

async function dedentAndCopy(editor: Editor, view: MarkdownView): Promise<void> {
	// Editor.getSelection() seems to only copy the first selection range.
	// So, grab the ranges from the editor, and get the text ourselves.

	// @ts-expect-error, not typed
	const editorView = editor.cm as EditorView;
	const {
		state: {
			selection: {
				ranges
			},
			doc
		}
	} = editorView;
	
	if (ranges.length <= 0) {
		new Notice("No ranges to copy!");
		return;
	}

	let texts: Text[] = [];

	// Pull out the text from the document for each selection range.
	for (const range of ranges) {
		const from = Math.min(range.anchor, range.head);
		const to = Math.max(range.anchor, range.head);
		texts.push(doc.slice(from, to));
	}
	
	// Merge the text, and then apply dedent.
	const text = dedent(texts.map(t => t.toString()).join("\n"));
	
	// Copy to clipboard.
	const clipboardData = new ClipboardItem({
		"text/plain": new Blob([text], { type: 'text/plain' })
	});
	
	return navigator.clipboard.write([clipboardData])
		.then(() => {
			new Notice("Text copied!")
			
			// Move cursor to the head of the first range.
			if (ranges[0]) {
				editor.setSelection(editor.offsetToPos(ranges[0].head));
			}
		})
}

export default class DedentCopyPlugin extends Plugin {
	async onload() {
		this.addCommand({
			id: 'copy-dedent',
			name: 'Copy dedent text',
			editorCallback: dedentAndCopy,
		});
	}
}