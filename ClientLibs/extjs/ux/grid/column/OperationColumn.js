Ext.define('Ext.ux.grid.column.OperationColumn', {
    extend: 'Skirtle.grid.column.Component',
    alias: ['widget.operationcolumn'], 
    alternateClassName: 'Ext.grid.OperationColumn',
    initComponent: function () {
        var me = this;
        if (me.store) {
            me.store = Ext.getStore(me.store);
            if (me.store.autoCreated) {
                me.valueField = me.displayField = 'field1';
                if (!me.store.expanded) {
                    me.displayField = 'field2';
                }
            }
        }
        me.callParent();
    }
    , defaultRenderer: function (value) {
        var me = this;
        if (me.store) {
            var v = me.store.findRecord(me.valueField, value);
            if (Ext.isEmpty(v)) {
                return value;
            }
            return v.get(me.displayField);
        }
        return value;
    }
});
