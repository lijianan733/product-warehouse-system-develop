//grid的rowexpander插件列宽度重写
Ext.define('Ext.ux.override.RowExpander', {
    override: 'Ext.grid.plugin.RowExpander',
    //返回true，or false,renderer中根据该返回值，来是否渲染展开组件
    isHadGridRowExpander: function (record) {
        return true
    },
    getHeaderConfig: function () {
        var me = this;

        return {
            //原宽度为24
            width: 30,
            lockable: false,
            sortable: false,
            resizable: false,
            draggable: false,
            hideable: false,
            menuDisabled: true,
            tdCls: Ext.baseCSSPrefix + 'grid-cell-special',
            innerCls: Ext.baseCSSPrefix + 'grid-cell-inner-row-expander',
            renderer: function (value, metadata, record) {
                // Only has to span 2 rows if it is not in a lockable grid.
                if (!me.grid.ownerLockable) {
                    metadata.tdAttr += ' rowspan="2"';
                }
                if (me.isHadGridRowExpander(record)) {
                    return '<div class="' + Ext.baseCSSPrefix + 'grid-row-expander"></div>';
                } else {
                    return null;
                }
            },
            processEvent: function (type, view, cell, rowIndex, cellIndex, e, record) {
                if (type == "mousedown" && e.getTarget('.x-grid-row-expander')) {
                    me.toggleRow(rowIndex, record);
                    return me.selectRowOnExpand;
                }
            }
        };
    }
});
