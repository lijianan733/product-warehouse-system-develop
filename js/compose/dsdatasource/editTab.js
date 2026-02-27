/**
 * Created by admin on 2019/4/10.
 */
Ext.Loader.syncRequire(["CGP.compose.dsdatasource.model.DsdataSource", "CGP.compose.dsdatasource.view.editJson"]);
Ext.define("CGP.compose.dsdatasource.editTab", {
    extend: "Ext.tab.Panel",
    region: 'center',
    header: false,
    createOrEdit: 'create',
    initComponent: function () {
        var me = this;
        me.data = {};
        var urlParams = Ext.Object.fromQueryString(location.search);
        me.editModel = Ext.ModelManager.getModel("CGP.compose.dsdatasource.model.DsdataSource");
        me.createOrEdit = urlParams.id ? 'edit' : 'create';
        me.itemId = 'dsdatasource';
        me.title = i18n.getKey("dsdatasource");
        //var controller = Ext.create('CGP.compose.dsdatasource.controller.Controller');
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

        var Information = Ext.create('CGP.compose.dsdatasource.view.Information', {
            dataSourceModel: me.editModel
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
        }
        else {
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
        Ext.create('CGP.compose.dsdatasource.view.editJson', {
            editTab: comp
        });
    },
    submitData:function(){
        var me = this;
        var items = me.items.items, isValid = true;
        var controller = Ext.create('CGP.compose.dsdatasource.controller.Controller');
        Ext.Array.each(items, function (item) {
            if (isValid&&!item.isValid())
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