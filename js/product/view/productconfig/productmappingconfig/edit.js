Ext.Loader.syncRequire([
        'CGP.product.view.productconfig.productmappingconfig.model.ProductMappingCfgModel',
        'Ext.ux.form.field.MultiGridCombo',
        'CGP.product.view.productconfig.view.SelectBomConfigGridCombo'
    ]
);
Ext.onReady(function () {


    var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
    var store = Ext.create('CGP.product.view.productconfig.productmappingconfig.store.ProductMappingCfgStore', {
        pageSize: 1000,
        params: {
            filter: '[{"name":"productConfigId","value":' + builderConfigTab.productConfigId + ',"type":"number"}]'
        }
    });


    var page = Ext.widget({
        block: 'product',
        xtype: 'uxeditpage',
        gridPage: 'BuilderBomConfig.html',
        tbarCfg: {
            btnCreate: {
                hidden: true
            },
            btnSave: {
                handler: function () {
                    page.form.submitForm({
                        callback: function (data, operation, success) {
                            if (success) {
                                page.toolbar.buttonCreate.enable();
                                page.toolbar.buttonCopy.enable();
                                Ext.Msg.alert('提示', '保存成功', function (btn) {
                                    const controller = Ext.create('CGP.product.view.productconfig.productmockupconfig.controller.Controller');
                                    controller.JSTabPanelClose('productmappingconfigedit');
                                })
                            }
                        }
                    });
                }
            },
            btnCopy: {
                handler: function () {
                    var basicForm = this.ownerCt.ownerCt.form;
                    var me = basicForm;
                    me.changeMode(me.mode.creating);
                    me._rawModels.each(function (m) {
                        var rec = m.copy();
                        rec.setId(null);
                        var configVersion = rec.get('configVersion');
                        rec.set('configVersion', parseInt(configVersion) + 1);//记录的值增加1
                        Ext.data.Model.id(rec);//自动生成id
                        me.loadModel(rec);
                    });
                }
            }
        },
        formCfg: {
            model: 'CGP.product.view.productconfig.productmappingconfig.model.ProductMappingCfgModel',
            remoteCfg: false,
            columnCount: 1,
            isRefreshField: false,
            items: [

                {
                    name: 'productConfigId',
                    xtype: 'numberfield',
                    fieldLabel: i18n.getKey('productConfigId'),
                    itemId: 'builderConfigId',
                    hidden: true,
                    value: builderConfigTab.productConfigId,
                    allowBlank: false
                },
                {
                    name: 'status',
                    xtype: 'combo',
                    editable: false,
                    allowBlank: false,
                    fieldLabel: i18n.getKey('status'),
                    itemId: 'status',
                    store: Ext.create('Ext.data.Store', {
                        fields: ['type', "value"],
                        data: [
                            {
                                type: '草稿', value: 1
                            },
                            {
                                type: '测试', value: 2
                            }, {
                                type: '上线', value: 3
                            }
                        ]
                    }),
                    displayField: 'type',
                    valueField: 'value',
                    queryMode: 'local',
                    value: 1

                },
                {
                    name: "configVersion",
                    xtype: "textfield",
                    id: 'configVersion',
                    readOnly: true,
                    fieldStyle: 'background-color:silver',
                    fieldLabel: i18n.getKey('configVersion'),
                    itemId: 'configVersion'
                },

                {
                    name: "modifyVersion",
                    xtype: "textfield",
                    id: 'modifyVersion',
                    readOnly: true,
                    fieldStyle: 'background-color:silver',
                    fieldLabel: i18n.getKey('子版本'),
                    itemId: 'modifyVersion',
                    value: 1
                },

                {
                    name: "mappingVersion",
                    xtype: "textfield",
                    value: '2',
                    readOnly: true,
                    fieldStyle: 'background-color:silver',
                    id: 'mappingVersion',
                    fieldLabel: i18n.getKey('mappingVersion'),
                    itemId: 'mappingVersion'
                }, {
                    xtype: 'select_bomconfig_gridcombo',
                    name: 'bomCompatibilities',
                    itemId: 'bomCompatibilities',
                    productConfigId: builderConfigTab.productConfigId,
                    attributeVersionId: builderConfigTab.attributeVersionId
                },
                {
                    xtype: "textarea",
                    name: "description",
                    itemId: 'description',
                    fieldLabel: i18n.getKey('description'),
                },
                {
                    xtype: 'hiddenfield',
                    name: 'sourceConfigId',
                    itemId: 'sourceConfigId'
                }]
        },
        listeners: {
            "render": function (page) {
                if (page.form.getCurrentMode() == 'creating') {
                    store.on('load', function () {
                        var lastRecord = store.getAt(store.getCount() - 1);
                        if (Ext.isEmpty(lastRecord)) {
                            Ext.getCmp('configVersion').setValue('1');
                        } else {
                            var configVersion = parseInt(lastRecord.get('configVersion')) + 1 + '';
                            Ext.getCmp('configVersion').setValue(configVersion);
                        }

                    })
                }
            },
            afterrender: function () {
                var page = this;
                var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
                var productId = builderConfigTab.productId;
                var isLock = JSCheckProductIsLock(productId);
                if (isLock) {
                    JSLockConfig(page);
                }
            }
        },
    });
});
