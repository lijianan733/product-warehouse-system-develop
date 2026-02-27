/**
 * @author xiu
 * @date 2024/9/23
 */
Ext.define("CGP.product.view.managerskuattribute.view.attributeProfile.InfoTabs", {
    extend: "Ext.tab.Panel",
    alias: 'widget.rttypeinfo',
    componentInit: false,
    region: 'center',
    itemId: 'infoTab',
    layout: 'fit',
    record: null,
    title: i18n.getKey("information"),
    initComponent: function () {
        var me = this,
            controller = Ext.create('CGP.product.view.managerskuattribute.controller.Controller');

        me.callParent(arguments);
    },
    refreshData: function (record) {
        var me = this;
        me.record = record;
        if (!me.componentInit)
            me.addItem();
        me.recordId = record.get('id');
        me.setTitle(i18n.getKey('information') + ':' + record.get('name'));
        Ext.Array.each(me.items.items, function (item) {
            item.refreshData(record);
        });

        me.setActive(me.items.items[0]);
    },
    addItem: function () {
        var me = this,
            rtAttributeDef = Ext.create('CGP.product.view.managerskuattribute.view.attributeProfile.AttributePanel', {
                tab: me,
                record: me.record,
                itemId: 'attributePanel'
            });

        me.add([rtAttributeDef]);
        me.componentInit = true;
    }
})
