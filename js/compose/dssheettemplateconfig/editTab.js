/**
 * Created by admin on 2019/4/10.
 */
Ext.Loader.syncRequire(["CGP.compose.dssheettemplateconfig.model.SheetTemplateConfig", "CGP.compose.dssheettemplateconfig.view.editJson"]);
Ext.define("CGP.compose.dssheettemplateconfig.editTab", {
    extend: "Ext.tab.Panel",
    region: 'center',
    header: false,

    initComponent: function () {
        var me = this;
        me.data = {};
        var urlParams = Ext.Object.fromQueryString(location.search);
        me.editModel = Ext.ModelManager.getModel("CGP.compose.dssheettemplateconfig.model.SheetTemplateConfig");
        me.createOrEdit = urlParams.id ? 'edit' : 'create';
        me.itemId = 'dssheettemplateconfig';
        me.title = i18n.getKey("dssheettemplateconfig");

        me.tbar = Ext.create('Ext.toolbar.Toolbar', {
            items: [
                {
                    itemId: 'btnSave',
                    text: i18n.getKey('save'),
                    iconCls: 'icon_save',
                    handler: function (comp) {
                        me.submitData();
                    }
                },
                {
                    xtype: 'button',
                    itemId: "copy",
                    text: i18n.getKey('copy'),
                    iconCls: 'icon_copy',
                    disabled: urlParams.id == null,
                    handler: function () {
                        Ext.Msg.confirm(i18n.getKey('prompt'), '是否复制保存为一个新数据', function (conf) {
                            if (conf == 'yes') {
                                me.createOrEdit = 'create';
                                me.submitData();
                            }
                        });
                    }
                },
                {
                    xtype: 'button',
                    itemId: "checkJson",
                    //disabled: urlParams.id == null,
                    text: i18n.getKey('check') + i18n.getKey('JSON'),
                    iconCls: 'icon_check',
                    handler: function () {
                        me.showJsonData(me)

                    }
                }
            ]
        });

        var Information = Ext.create('CGP.compose.dssheettemplateconfig.view.Information', {
            sheetTemplateModel: me.editModel
        });
        me.items = [
            Information
        ];
        me.callParent(arguments);
        if (!Ext.isEmpty(urlParams.id)) {
            me.editModel.load(Number(urlParams.id), {
                success: function (record, operation) {
                    me.editModel.data = record.data;
                    me.refreshData(record.data);
                }
            });
        } else {
            me.editModel.data={};
        }
    },
    refreshData: function (data) {
        var me = this;
        var items = me.items.items;
        me.data = data;
        Ext.Array.each(items, function (item) {
            item.refreshData(data);
        })
    },
    showJsonData: function (comp) {
        Ext.create('CGP.compose.dssheettemplateconfig.view.editJson', {
            editTab: comp
        });
    },

    submitData:function(){
        var me=this;
        var controller = Ext.create('CGP.compose.dssheettemplateconfig.controller.Controller');
        var items = me.items.items, isValid = true;
        Ext.Array.each(items, function (item) {
            if (isValid && !item.isValid())
                isValid = false;
            me.editModel.data=Ext.Object.merge(me.editModel.data, item.getValue());
        });
        if (isValid) {
            if (me.createOrEdit == 'create') {
                delete me.editModel.data._id;
            }
            var mask = me.setLoading();
            var saveData = [];
            saveData.push(me.editModel.data);
            controller.addPageTemplateConfigWin(saveData, me, mask);
        }
    }
});