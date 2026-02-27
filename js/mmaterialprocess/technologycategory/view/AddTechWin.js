Ext.define('CGP.mmaterialprocess.technologycategory.view.AddTechWin', {
    extend: 'Ext.window.Window',
    modal: true,
    layout: 'fit',
    maximizable: true,
/*
    maximized: true,
*/
    width:800,
    height:500,
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('add') + i18n.getKey("technology");
        me.items = [Ext.create('CGP.mmaterialprocess.technologycategory.view.InfoTab', {
            selectTypeWin: me.selectTypeWin,
            editOrNew: 'add',
            editWin: me,
            category: me.category,
            tree: me.tree,
            technologyType: me.technologyType,
            gridStore: me.gridStore
        })];

        me.listeners = {
            'afterrender': function (window) {

            },
            close: function () {
                if (me.selectTypeWin) {
                    me.selectTypeWin.close();
                }
            }
        };
        me.callParent(arguments);
        //渲染添加工艺的子组件
        var category = me.category.getData();
        category.idReference = category._id;
        me.items.items[0].refreshData({
            clazz: me.technologyType,
            category: category
        });
    }
})
;
