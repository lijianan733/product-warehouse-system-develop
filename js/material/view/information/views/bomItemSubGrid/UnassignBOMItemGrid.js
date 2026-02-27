/**
 *
 * 待定件展示grid，
 * 有两个store，一个是所有记录的store，一个是从所有记录store中筛选出指定类型数据组成的store是，显示是修改子store，保存时修改总的记录store
 */
Ext.Loader.syncRequire([
    'CGP.material.view.information.views.bomItemSubGrid.OptionalMaterialColumn'
])
Ext.define("CGP.material.view.information.views.bomItemSubGrid.UnassignBOMItemGrid", {
    extend: "CGP.material.view.information.views.bomItemSubGrid.BomItemSupGrid",
    constructor: function (config) {
        var me = this;
        me.store = config.gridstore;
        me.setVisible(me.store.getCount());//设置是否可见
        me.title = i18n.getKey('bomItem');
        var controller = Ext.create('CGP.material.controller.Controller');
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this;
        me.columns = Ext.Array.merge(me.columns, [
         /*   {
                xtype: 'optionalmaterialcolumn'
            },*/
            {
                dataIndex: 'range',
                text: i18n.getKey('minValue'),
                minWidth: 70,
                tdCls: 'vertical-middle',
                itemId: 'min',
                renderer: function (value, meta) {
                    return value.min;
                }
            },
            {
                dataIndex: 'range',
                text: i18n.getKey('maxValue'),
                minWidth: 70,
                tdCls: 'vertical-middle',
                itemId: 'max',
                renderer: function (value, meta) {
                    return value.max;
                }
            }
        ]);
        me.callParent(arguments);
    }

})