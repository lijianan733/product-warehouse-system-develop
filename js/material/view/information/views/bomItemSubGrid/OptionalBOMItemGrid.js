Ext.Loader.syncRequire([
    'CGP.material.view.information.views.bomItemSubGrid.OptionalMaterialColumn'
])
Ext.define("CGP.material.view.information.views.bomItemSubGrid.OptionalBOMItemGrid", {
    extend: "CGP.material.view.information.views.bomItemSubGrid.BomItemSupGrid",
    constructor: function (config) {
        var me = this;
        me.store = config.gridstore;
        me.setVisible(me.store.getCount());
        me.title = i18n.getKey('bomItem');
        var controller = Ext.create('CGP.material.controller.Controller');
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this;
        me.columns = Ext.Array.merge(me.columns, [
      /*      {
                xtype: 'optionalmaterialcolumn'
            }*/
        ]);
        me.callParent(arguments);
        /*        me.content = me;
         window.controller = controller;*/
    }

})