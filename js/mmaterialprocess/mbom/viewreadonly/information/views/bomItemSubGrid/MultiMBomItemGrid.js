Ext.define("CGP.mmaterialprocess.mbom.viewreadonly.information.views.bomItemSubGrid.MultiMBomItemGrid", {
    extend: "CGP.mmaterialprocess.mbom.viewreadonly.information.views.bomItemSubGrid.BomItemSupGrid",
    constructor: function (config) {
        var me = this;
        me.store = config.gridstore;
        me.setVisible(me.store.getCount());
        me.title = i18n.getKey('bomItem');
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        me.callParent(arguments)
    },
    initComponent: function () {
        var me = this;
        me.columns = Ext.Array.merge(me.columns, [
            {
                dataIndex: 'reason',
                text: i18n.getKey('reason'),
                width: 270,
                sortable: false,
                tdCls: 'vertical-middle',
                itemId: 'reason',
                renderer: function (v, record) {
                    return i18n.getKey(v);
                }
            }
        ]);
        me.callParent(arguments);
        /*        me.content = me;
         window.controller = controller;*/
    }

})
