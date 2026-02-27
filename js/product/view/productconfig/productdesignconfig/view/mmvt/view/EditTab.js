Ext.Loader.syncRequire([]);
Ext.define("CGP.product.view.productconfig.productdesignconfig.view.mmvt.view.EditTab", {
    extend: "Ext.tab.Panel",
    alias: 'widget.simplifybompage',
    componentInit: false,
    region: 'center',
    itemId: 'infoTab',
    layout: 'fit',
    header: false,
    productConfigDesignId: null,
    productBomConfigId: null,
    bomTreeRecord: null,//记录在bomTreePanel中选择的节点
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey("MMVT");
        me.callParent(arguments);
    },
    refreshData: function (data) {
        var me = this;
        me.data = data;
        if (!me.componentInit) {
            me.addItem(data);
        }
        Ext.Array.each(me.items.items, function (item) {
            item.refreshData(data);
        });
        me.setActive(me.items.items[0]);
    },
    addItem: function (data) {
        var me = this;
        var mmvtGrid = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.mmvt.view.GridTypeManagePage', {
            data: data,
            topTab: me,
            title: 'MMVT',
            productBomConfigId: me.productBomConfigId,
            designId: me.productConfigDesignId,
        });
        me.add([mmvtGrid]);
        me.componentInit = true;
    }
});
