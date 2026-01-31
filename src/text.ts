export function dedent(text: string): string {
    // Get lines
	const lines = text.split('\n');
    // Filter to lines that contain more than just whitespace.
	const non_blank_lines = lines.filter(s => s.match(/^\s*$/) === null);
    // Sort by localeCompare. Lines with least whitespace should be first,
    // lines with the most should be last.
    const sorted_lines = non_blank_lines.sort((a, b) => a.localeCompare(b));
    // Get shortest line.
    const l1 = sorted_lines[0] ?? '';
    // Get longest line.
    const l2 = sorted_lines[sorted_lines.length-1] ?? '';
    
    // Proceed until characters in each line do not match,
    // or we run into a character that is not a space or tab.
	let margin = 0;
	for (margin = 0; margin < l1.length; ++margin) {
		const c = l1[margin];

		if (c != l2[margin] || c !== ' ' && c !== '\t') {
			break;
		}
	}
	
	return lines
		.map(l => l.slice(margin))
		.map(s => s.match(/^\s*$/) === null ? s : '')
		.join("\n")
}