Ext.Loader.syncRequire(['CGP.mmaterialprocess.mbom.view.mbidecision.view.MBINodeForm']);
Ext.define("CGP.mmaterialprocess.mbom.view.mbidecision.view.MbiDecisionTab", {
    extend: "Ext.tab.Panel",
    componentInit: false,
    region: 'center',
    xtype: 'tabpanel',
    itemId: 'centerTabPanel',

    initComponent: function () {
        var me = this;
        //me.title = i18n.getKey("materialInfo");
        var controller = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.controller.Controller');
        if(Ext.isEmpty(me.tbar)){
            me.tbar = Ext.create('Ext.toolbar.Toolbar', {
                items: [
                    {
                        xtype: 'button',
                        iconCls: 'icon_save',
                        itemId: 'btnSave',
                        text: i18n.getKey('save'),
                        handler: function (view) {
                            var centerPanel = me;
                            var centerTabPanel = centerPanel.getComponent('centerTabPanel');
                            var data = me.getValues();
                            if (data) {
                                centerPanel.controller.saveCenterPanel(data, centerPanel, centerPanel.treePanel)
                            }
                        }
                    }
                ]
            });
        }

        me.items = [{
            xtype: 'mbinodeform'
        }];

        me.callParent(arguments);

    },
    refreshData: function (data) {
        var me = this;
        if (data) {//编辑
            me.createOrEdit = 'edit';
            for (var i = 0; i < me.items.items.length; i++) {
                var item = me.items.items[i];
                item.setValue(data);
            }
        } else {//新建
            me.createOrEdit = 'create';
            for (var i = 0; i < me.items.items.length; i++) {
                var item = me.items.items[i];
                item.setValue(data);
            }
        }

    },
    getValues: function () {
        var me = this;
        var result = {};
        var isValid = true;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.isValid()) {
                result = Ext.Object.merge(result, item.getValues());
            } else {
                isValid = false;
            }
        }
        if (isValid) {
            return result;

        } else {
            return false;
        }
    }
});