import { visit } from 'unist-util-visit';

/** 본문 표를 가로 스크롤 컨테이너로 감쌉니다(모바일에서 표가 페이지를 밀지 않도록). */
export default function rehypeWrapTables() {
  return (tree) => {
    visit(tree, 'element', (node, index, parent) => {
      if (!parent || node.tagName !== 'table' || index === null) return;
      if (parent.tagName === 'div' && parent.properties?.className?.includes?.('table-wrap')) return;
      const wrapper = {
        type: 'element',
        tagName: 'div',
        properties: { className: ['table-wrap'] },
        children: [node],
      };
      parent.children[index] = wrapper;
    });
  };
}
