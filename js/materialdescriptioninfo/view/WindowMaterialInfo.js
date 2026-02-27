/**
 * @author xiu
 * @date 2023/4/24
 */
Ext.define('CGP.materialdescriptioninfo.view.WindowMaterialInfo', {
    extend: "Ext.grid.Panel",
    layout: 'fit',
    scroll: 'vertical',
    selType: 'checkboxmodel',
    border: 0,
    newData: [],
    autoScroll: true,
    initComponent: function () {
        var me = this;
        me.store = Ext.create('Ext.data.Store', {
            fields: ['name'],
            data: me.newData
        });
        me.columns = [
            {
                text: i18n.getKey('key'),
                dataIndex: 'name',
                flex: 1
            },
        ]
        me.callParent();
    },
})
