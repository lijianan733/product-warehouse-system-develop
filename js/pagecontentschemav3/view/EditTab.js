Ext.Loader.syncRequire([
    'CGP.pagecontentschemav3.config.Config',
    'CGP.dyparams.view.DynamicValueBtn',
    'CGP.pagecontentschemav3.view.canvasv2.view.ManageCanvasGrid'
])
Ext.define("CGP.pagecontentschemav3.view.EditTab", {
    extend: "Ext.tab.Panel",
    region: 'center',
    pageContentSchemaId: null,
    pageContentSchemaData: null,
    controller: null,
    id: 'PCSTab',
    setValue: function (data) {
        var me = this;
        me.pageContentSchemaData = data;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            item.setValue(data);
        }
    },
    getValue: function () {
        var me = this;
        var pageContentSchemaId = me?.pageContentSchemaData?._id;
        var result = {};
        for (var i = 0; i < me.items.items.length; i++) {
            result = Ext.Object.merge(result, me.items.items[i].getValue());
        }
        var pageContentSchemaData = {};
        //有id就取最新的数据
        if (pageContentSchemaId) {
            pageContentSchemaData = me.controller.getPageContentSchema(pageContentSchemaId);
        } else if (me?.pageContentSchemaData && Ext.isEmpty(pageContentSchemaId)) {
            //复制后的数据
            pageContentSchemaData = me?.pageContentSchemaData;
        }
        if (pageContentSchemaData) {
            result = Ext.Object.merge(pageContentSchemaData || {}, result);
            me.controller.clearNullValueKey(result, true, CGP.pagecontentschemav3.config.Config.notClearField);
            console.log(result);
        }
        return result;
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.isValid() == false) {
                isValid = false;
                me.setActiveTab(item);
                break;
            }
        }
        return isValid;
    },
    listeners: {
        tabchange: function (tabPanel, newCard, oldCard, eOpts) {
            var tbar = tabPanel.getDockedItems('toolbar[dock="top"]')[0];
            tbar.setVisible(newCard.itemId != 'canvas_edit');
            if (newCard.itemId == 'canvas_edit') {
                if (newCard.rendered) {
                    //获取最新的PCS数据
                    newCard.refreshPCSData();
                }
            }
        }
    },
    initComponent: function () {
        var me = this;
        var information = Ext.create('CGP.pagecontentschemav3.view.Information');
        var layers = Ext.create('CGP.pagecontentschemav3.view.Layers');
        var canvas = Ext.create('CGP.pagecontentschemav3.view.canvasv2.view.ManageCanvasGrid', {
            itemId: 'canvas'
        });
        me.items = [information, layers, canvas];
        me.controller = Ext.create('CGP.pagecontentschemav3.controller.Controller');
        me.tbar = {
            layout: 'hbox',
            items: [
                {
                    xtype: 'button',
                    text: '<font color="red">' + i18n.getKey('save') + '</font>',
                    iconCls: 'icon_save',
                    disabled: JSGetQueryString('id') == '52080718',//特定只能查看的记录
                    handler: function (btn) {
                        var tab = btn.ownerCt.ownerCt;
                        if (tab.isValid()) {
                            var result = tab.getValue();
                            console.log(result);
                            var responseData = tab.controller.savePageContentSchema(result, tab);
                            //保存动态值配置
                            var pcsData = tab.controller.getPageContentSchema(responseData._id);
                            CGP.dyparams.mixins.ExtraComponent.saveDynamicValueConfig(window.dynamicValueConfig, window.enablePCSElementsDynamic, pcsData);
                            var toolbar = tab.getDockedItems('toolbar[dock="top"]')[0];
                            var dynamicValue = toolbar.getComponent('dynamicValue');
                            dynamicValue.show();
                        }
                    }
                },

                {
                    xtype: 'button',
                    text: i18n.getKey('当前界面JSON数据'),
                    iconCls: 'icon_check',
                    width: 150,
                    handler: function (btn) {
                        var tab = btn.ownerCt.ownerCt;
                        var rawData = tab.getValue();
                        me.controller.checkPageContentSchemaData(rawData, tab);
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('保留字段'),
                    iconCls: 'icon_help',
                    handler: function (btn) {
                        var win = Ext.create('Ext.window.Window', {
                            modal: true,
                            title: '保留字段(即该字段的值为空值时,也保留该字段;联系后台修改)',
                            width: 450,
                            constrain: true,
                            layout: 'fit',
                            items: [
                                {
                                    xtype: 'arraydatafield',
                                    margin: 5,
                                    height: 250,
                                    readOnly: true,
                                    checkOnly: true,
                                    allowDelete: false,
                                    value: CGP.pagecontentschemav3.config.Config.notClearField
                                }
                            ],
                        });
                        win.show();
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('copy'),
                    itemId: 'copyBtn',
                    iconCls: 'icon_copy',
                    disabled: (!me.pageContentSchemaId) || (JSGetQueryString('id') == '52080718'),
                    handler: function (btn) {
                        var tab = btn.ownerCt.ownerCt;
                        tab.pageContentSchemaData._id = null;
                        btn.setDisabled(true);
                        var baseInfoForm = tab.getComponent('information');
                        var _id = baseInfoForm.getComponent('_id');
                        _id.setValue();
                        var pageContentSchemaEdit = top.Ext.getCmp('tabs').getComponent('pagecontentschemav3_edit');
                        pageContentSchemaEdit.setTitle(i18n.getKey('create') + '_pageContentSchema');
                        Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('修改数据后,点击保存完成新建'));

                    }
                },
                {
                    xtype: 'splitter'
                },
                {
                    xtype: 'dynamic_value_btn',
                    itemId: 'dynamicValue',
                    contextStore: Ext.data.StoreManager.get('pcsContextStore'),
                    hidden: ((!JSGetQueryString('id')) || JSGetQueryString('id') == 52080718),//52080718这是测试用的pcs
                    targetConfig: {
                        _id: JSGetQueryString('id'),
                        clazz: 'com.qpp.cgp.domain.bom.PageContentSchema'
                    }
                },
            ]
        };
        me.callParent(arguments);
    }
});
