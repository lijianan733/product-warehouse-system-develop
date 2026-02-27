/**
 * 这是拖拽时候指定使用行号进行拖拽时，引入该文件，重写他拖拽的触发方法
 */
Ext.define('NestedGrid.overrides.view.Table', {
    override: 'Ext.view.Table',
    checkThatContextIsParentGridView: function (e) {
        var target = Ext.get(e.target);
        var parentGridView = target.up('.x-grid-view');
        return !(!parentGridView || this.el.id != parentGridView.id);
    },
    processItemEvent: function (record, row, rowIndex, e) {
        if (e.target && !this.checkThatContextIsParentGridView(e)) {
            return false;
        } else {
            return this.callParent([record, row, rowIndex, e]);
        }
    }
});