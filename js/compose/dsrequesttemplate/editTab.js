/**
 * Created by admin on 2019/4/10.
 */
Ext.Loader.syncRequire(["CGP.compose.dsrequesttemplate.model.RequestTemplate", "CGP.compose.dsrequesttemplate.view.editJson"]);
Ext.define("CGP.compose.dsrequesttemplate.editTab", {
    extend: "Ext.tab.Panel",
    region: 'center',
    header: false,

    initComponent: function () {
        var me = this;
        me.data = {};
        var urlParams = Ext.Object.fromQueryString(location.search);
        me.editModel = Ext.ModelManager.getModel("CGP.compose.dsrequesttemplate.model.RequestTemplate");
        me.createOrEdit = urlParams.id ? 'edit' : 'create';
        me.itemId = 'dsrequesttemplate';
        me.title = i18n.getKey("dsrequesttemplate");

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

        var Information = Ext.create('CGP.compose.dsrequesttemplate.view.Information', {
            requestTemplateModel: me.editModel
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
        Ext.create('CGP.compose.dsrequesttemplate.view.editJson', {
            editTab: comp
        });
    },

    submitData:function(){
        var me=this;
        var controller = Ext.create('CGP.compose.dsrequesttemplate.controller.Controller');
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