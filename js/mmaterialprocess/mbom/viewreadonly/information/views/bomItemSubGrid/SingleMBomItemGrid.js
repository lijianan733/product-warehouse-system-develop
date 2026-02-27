Ext.define("CGP.mmaterialprocess.mbom.viewreadonly.information.views.bomItemSubGrid.SingleMBomItemGrid", {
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

        ]);
        me.callParent(arguments);

    }

})
