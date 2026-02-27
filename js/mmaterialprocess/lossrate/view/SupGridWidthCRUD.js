/**
 * Created by nan on 2021/6/28
 */
Ext.define('CGP.mmaterialprocess.lossrate.view.SupGridWidthCRUD', {
    extend: 'Ext.ux.grid.GridWithCRUD',
    rawData: null,
    isValid: function () {
        var me = this;
        var isValid = true;
        return isValid;
    },
    setValue: function (data) {
        console.log(data);
        var me = this;
        me.rawData = data;
        me.store.proxy.data = data;
        me.store.load();

    },
    getValue: function () {
        var me = this;
        var result = [];
        for (var i = 0; i < me.store.getCount(); i++) {
            var record = me.store.getAt(i);
            result.push(record.getData());
        }
        return result;
    },
    initComponent: function () {
        var me = this;
        me.columns = [{
            xtype: 'rownumberer',
            tdCls: 'vertical-middle',
        }].concat(me.columns);
        me.callParent();
    }
})