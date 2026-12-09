/**
 * Demote every heading of a markdown entry by one level (h1 → h2, ...).
 * The layout renders the entry title as the page's only <h1>, while the
 * content files start their sections with `#`.
 */
export default function rehypeShiftHeadings() {
    const visit = (node) => {
        if (node.type === 'element' && /^h[1-5]$/.test(node.tagName)) {
            node.tagName = `h${Number(node.tagName[1]) + 1}`;
        }
        node.children?.forEach(visit);
    };
    return (tree) => visit(tree);
}
