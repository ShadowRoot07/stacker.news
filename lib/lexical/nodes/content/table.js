import { TableNode, TableCellNode, TableRowNode } from '@lexical/table'

export class SNTableNode extends TableNode {
  static getType() { return 'table' }
  static clone(node) { return new SNTableNode(node.__key) }

  exportDOM() {
    return { element: document.createElement('table') }
  }
}

export class SNTableCellNode extends TableCellNode {
  static getType() { return 'tablecell' }
  static clone(node) { return new SNTableCellNode(node.__colSpan, node.__rowSpan, node.__key) }

  exportDOM() {
    return { element: document.createElement(this.__headerState > 0 ? 'th' : 'td') }
  }
}

export class SNTableRowNode extends TableRowNode {
  static getType() { return 'tablerow' }
  static clone(node) { return new SNTableRowNode(node.__key) }

  exportDOM() {
    return { element: document.createElement('tr') }
  }
}

