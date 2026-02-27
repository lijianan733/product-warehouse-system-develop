/**
 * @author xiu
 * @date 2023/8/25
 */
Ext.Loader.syncRequire([
    'CGP.productpartprice.view.priceScopeGrid',
])
Ext.define('CGP.productpartprice.view.priceScopeCenter', {
    extend: 'Ext.tab.Panel',
    alias: 'widget.priceScopeCenter',
    initComponent: function () {
        const me = this;
        me.items = [];
        me.callParent();
    },
    refreshData: function (record) {
        const me = this,
            priceScopeGrid = me.getComponent('priceScopeGrid');
        
        priceScopeGrid && me.removeAll();
        
        me.add(
            {
                xtype: 'priceScopeGrid',
                itemId: 'priceScopeGrid',
                record: record,
            }
        )
    }
})