/**
 * Created by miao on 2021/6/09.
 */
Ext.Loader.syncRequire([
    "CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.textparameter.model.TextParameter",
    'CGP.language.view.LanguageCodeGridCombo',
    'CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.textparameter.view.TemplateTextArea'
]);
Ext.define('CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.textparameter.Edit', {
    extend: "Ext.ux.form.ErrorStrickForm",
    autoScroll: true,
    scroll: 'vertical',
    layout: {
        type: 'border'
    },
    border: 0,
    bodyStyle: {
        padding: '0'
    },
    fieldDefaults: {
        labelWidth: 120,
        msgTarget: 'side',
        width: "100%"
    },

    parameterId: null,
    initComponent: function () {
        var me = this;
        var productController = Ext.create('CGP.product.view.productconfig.controller.Controller');
        var contentData = JSBuildProductContentData(JSGetQueryString('productId'));

        //这是天苗兄用的store;
        var contentAttributeStore = Ext.create('CGP.common.condition.store.ContentAttributeStore', {
            storeId: 'contentAttributeStore',
            proxy: {
                type: 'memory',
                reader: {
                    type: 'json',
                    idProperty: '_id'//一般不要用key,处理没指定时，会自动加上id字段,可以写别的
                },
            },
            data: contentData
        });
        var controller = Ext.create('CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.textparameter.controller.Controller');
        var gridStore = Ext.create('CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.textparameter.store.InnerParameter');
        me.tbar = [
            {
                text: i18n.getKey('save'),
                itemId: 'save',
                iconCls: 'icon_save',
                handler: function (btn) {
                    var eidtForm = btn.ownerCt.ownerCt;
                    if (eidtForm.isValid()) {
                        controller.saveTextParameter(eidtForm);
                    }
                }
            },
            {
                text: i18n.getKey('test'),
                itemId: 'test',
                iconCls: 'icon_test',
                handler: function (btn) {
                    controller.showTestTab(btn);
                }
            }
        ]
        me.items = [
            {
                region: 'north',
                xtype: 'errorstrickform',
                itemId: 'baseForm',
                minHeight: 180,
                items: [
                    {
                        xtype: 'numberfield',
                        itemId: 'id',
                        name: '_id',
                        hidden: true
                    },
                    {
                        xtype: 'combo',
                        name: 'name',
                        itemId: 'attributeCombo',
                        fieldLabel: i18n.getKey('name'),
                        queryMode: 'local',
                        displayField: 'displayName',
                        valueField: 'value',
                        // relativeText: itemData.name + '_field_' + index,
                        matchFieldWidth: true,
                        haveReset: true,
                        allowBlank: false,
                        labelAlign: 'left',
                        margin: '10 0 0 20',
                        width: 380,
                        store: Ext.create('Ext.data.Store', {
                            fields: ['value', 'displayName'],
                            data: [
                                {"value": "productInfor", "displayName": 'productInfor'},
                                {"value": "orderNumber", "displayName": 'orderNumber'},
                                {"value": "pageIndex", "displayName": 'pageIndex'},
                                {"value": "pageTotal", "displayName": 'pageTotal'},
                                {"value": "printQty", "displayName": 'printQty'},
                                {"value": "Qty", "displayName": 'Qty'},
                                {"value": "datePurchased", "displayName": 'datePurchased'}
                            ]
                        }),
                    },
                    {
                        xtype: 'uxfieldcontainer',
                        itemId: 'valueTemplate',
                        name: 'valueTemplate',
                        submitValue: Ext.emptyFn,
                        getName: function () {
                            var me = this;
                            return me.name;
                        },
                        diySetValue: function (data) {
                            var me = this,
                                textarea = me.getComponent('textarea');
                            textarea.setValue(data);
                        },
                        diyGetValue: function () {
                            var me = this,
                                textarea = me.getComponent('textarea');
                            return textarea.getValue();
                        },
                        layout: 'hbox',

                        width: 800,
                        margin: '5 0 50 20',
                        title: i18n.getKey('值模板(ZH)'),
                        defaults: {
                            minValue: 0,
                            maxValue: 255,
                            allowDecimals: false,
                            labelWidth: 90,
                            width: '100%'
                        },
                        tipInfo: '没有匹配的多语言配置时，使用默认的值模板',
                        items: [
                            {
                                xtype: 'template_text_area',
                                name: 'textarea',
                                itemId: 'textarea',
                                flex: 1,
                                textareaConfig: {
                                    grow: true,
                                    name: 'message',
                                    height: 130,
                                    anchor: '100%'
                                },
                                labelWidth: 120,
                                gridStore: gridStore,
                                fieldLabel: i18n.getKey('值模板(默认)'),

                            },
                            {
                                xtype: 'container',
                                width: 120,
                                margin: '0 0 0 5',
                                itemId: 'multiLanguage',
                                layout: {
                                    type: 'vbox',
                                    align: 'center',
                                    pack: 'center'
                                },
                                items: [
                                    {
                                        xtype: 'button',
                                        iconCls: 'icon_multilangual',
                                        text: '配置多语言',
                                        ui: 'default-toolbar-small',
                                        width: 120,
                                        itemId: 'multiLanguage_btn',
                                        handler: function (btn) {
                                            var valueTemplate = btn.ownerCt.ownerCt;
                                            var form = valueTemplate.ownerCt;
                                            var defaultTemplate = valueTemplate.diyGetValue();
                                            var multilingualValueTemplates = form.getComponent('multilingualValueTemplates');
                                            var localAttributeOptionStore = Ext.create('Ext.data.Store', {
                                                proxy: {
                                                    type: 'memory'
                                                },
                                                fields: [
                                                    'languageCode',
                                                    'valueTemplate'
                                                ],
                                                data: Ext.clone(multilingualValueTemplates.diyGetValue())
                                            })
                                            var win = Ext.create('Ext.window.Window', {
                                                title: '值模板(多语言)',
                                                modal: true,
                                                constrain: true,
                                                layout: 'fit',
                                                height: 300,
                                                width: 800,
                                                multilingualValueTemplates: multilingualValueTemplates,
                                                items: [
                                                    {
                                                        xtype: 'gridwithcrud',
                                                        name: 'multilingualValueTemplates',
                                                        itemId: 'multilingualValueTemplates',
                                                        viewConfig: {
                                                            enableTextSelection: true
                                                        },
                                                        store: localAttributeOptionStore,
                                                        resourceName: '值模板(多语言)',
                                                        columns: [
                                                            {
                                                                text: i18n.getKey('language'),
                                                                dataIndex: 'languageCode',
                                                                width: 100,
                                                                renderer: function (value, metadata, record) {
                                                                    metadata.tdAttr = 'data-qtip=' + value;
                                                                    return value;
                                                                }
                                                            },
                                                            {
                                                                xtype: 'auto_bread_word_column',
                                                                text: i18n.getKey('值模板'),
                                                                dataIndex: 'valueTemplate',
                                                                flex: 1,
                                                                renderer: function (value, metadata, record) {
                                                                    metadata.tdAttr = 'data-qtip=' + value;
                                                                    return value;
                                                                }
                                                            },
                                                        ],
                                                        identityField: 'languageCode',
                                                        winConfig: {
                                                            width: 600,
                                                            formConfig: {
                                                                isValidForItems: true,
                                                                useForEach: true,
                                                                defaults: {
                                                                    width: '100%'
                                                                },
                                                                layout: {
                                                                    type: 'vbox'
                                                                },
                                                                items: [
                                                                    {
                                                                        xtype: 'language_code_gridcombo',
                                                                        name: 'languageCode',
                                                                        itemId: 'languageCode',
                                                                        fieldLabel: i18n.getKey('语言'),
                                                                    },
                                                                    {
                                                                        xtype: 'template_text_area',
                                                                        name: 'valueTemplate',
                                                                        itemId: 'valueTemplate',
                                                                        flex: 1,
                                                                        textareaConfig: {
                                                                            value: defaultTemplate
                                                                        },
                                                                        height: '100%',
                                                                        gridStore: gridStore,
                                                                        fieldLabel: i18n.getKey('值模板'),
                                                                    },
                                                                ]
                                                            }
                                                        },
                                                    }
                                                ],
                                                bbar: {
                                                    xtype: 'bottomtoolbar',
                                                    saveBtnCfg: {
                                                        handler: function (btn) {
                                                            var win = btn.ownerCt.ownerCt;
                                                            var multilingualValueTemplates = win.getComponent('multilingualValueTemplates');
                                                            var arr = multilingualValueTemplates.store.proxy.data;
                                                            win.multilingualValueTemplates.diySetValue(arr);
                                                            win.close();
                                                        }
                                                    }
                                                }
                                            });
                                            win.show();
                                        }
                                    },
                                    {
                                        xtype: 'component',
                                        itemId: 'countInfo',
                                        id: 'countInfo',
                                        hidden: true,
                                        flex: 1,
                                        width: 120,
                                        html: `<div  style="font-weight: bold;height: 120px;color: red">未配置</div>`
                                    },
                                ]
                            }
                        ]
                    },
                    {
                        xtype: 'hiddenfield',
                        name: 'multilingualValueTemplates',
                        itemId: 'multilingualValueTemplates',
                        rawData: null,
                        diyGetValue: function () {
                            return this.rawData;
                        },
                        diySetValue: function (data) {
                            this.rawData = data;
                            var form = this.ownerCt;
                            var btn = form.down('[itemId=multiLanguage_btn]');
                            if (Ext.isEmpty(data)) {
                                Ext.getCmp('countInfo').update(`<div  style="font-weight: bold;height: 120px;color: red;">未配置</div>`);
                                btn.setIconCls('icon_multilangual')
                                btn.el.dom.setAttribute('data-qtip', `未配置`);
                            } else {
                                var code = data.map(function (item) {
                                    return item.languageCode;
                                });
                                Ext.getCmp('countInfo').update(`<div  style="font-weight: bold;height: 120px;color: green;word-wrap: break-word;">已配置: ${code.toString()}</div>`);
                                btn.setIconCls('icon_multilangual_finish')
                                btn.el.dom.setAttribute('data-qtip', `已配置: ${code.toString()}`);
                            }
                        }
                    }
                ]
            },
            {
                region: 'west',
                xtype: 'errorstrickform',
                itemId: 'parameterForm',
                header: false,
                useArrows: true,
                collapsible: true,
                width: 350,
                layout: 'fit',
                items: [
                    Ext.create('CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.textparameter.view.ParameterGrid', {
                        id: 'parameterGrid',
                        name: 'innerParameters',
                        itemId: 'innerParameters',
                        labelAlign: 'top',
                        allowBlank: false,
                        submitValue: true,
                        width: 350,
                        msgTarget: 'none',
                        gridStore: gridStore,
                        diySetValue: function (data) {
                            var me = this;
                            me.setSubmitValue(data);
                        },
                        diyGetValue: function () {
                            return this.getSubmitValue();
                        },
                        listeners: {
                            select: function (row, record, index) {
                                controller.selectType = record.data.valueType;
                                var valueGrid = Ext.getCmp('valueGrid');
                                valueGrid.refreshData(record, index);
                                var addValueBtn = valueGrid.getGrid().down('toolbar').getComponent('add');
                                if (addValueBtn.disabled) {
                                    addValueBtn.enable();
                                }
                            },
                        }
                    })
                ],
                isValid: function () {
                    var me = this;
                    var isValid = true;
                    var item = me.items.items[0];
                    if (item.rendered && !item.allowBlank && item.isValid() == false) {
                        isValid = false;
                    }
                    var innerParameters = item.getSubmitValue(), errors = {};
                    var arr = [];
                    innerParameters.forEach(function (arrEl) {
                        if (Ext.isEmpty(arrEl['valueMappings'])) {
                            arr.push(arrEl.name);
                            isValid = false;
                        }
                    });
                    if (isValid == false) {
                        me.showErrors({内部参数: `以下内部参数:${arr.toString()};没配置参数值`});
                    }
                    return isValid;
                }
            },
            {
                region: 'center',
                xtype: 'errorstrickform',
                itemId: 'valueForm',
                title: i18n.getKey('values'),
                header: false,
                flex: 1,
                bodyStyle: 'padding-top:0px',
                layout: 'fit',
                items: [
                    Ext.create('CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.textparameter.view.ValueGrid', {
                        id: 'valueGrid',
                        itemId: 'valueGrid',
                        submitValue: false,
                        labelAlign: 'top',
                        flex: 1,
                        controller: controller
                    })
                ]
            }
        ];
        me.callParent();
        if (me.parameterId > 0) {
            var textParameterModel = Ext.ModelManager.getModel("CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.textparameter.model.TextParameter");
            if (Ext.isEmpty(textParameterModel)) {
                textParameterModel = Ext.create('CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.textparameter.model.TextParameter');
            }
            textParameterModel.load(me.parameterId, {
                success: function (record, operation) {
                    me.setValue(record.data);
                }
            });
        }

    },
    isValid: function () {
        var me = this, isValid = true;
        var items = me.items.items;
        for (var i = 0; i < items.length; i++) {
            var item = items[i];
            if (!item.isValid()) {
                isValid = false;
                break;
            }
        }
        return isValid;
    },
    setValue: function (data) {
        var me = this;
        var items = me.items.items;
        for (var i = 0; i < items.length; i++) {
            var itemForms = items[i];
            for (var j = 0; j < itemForms.items.items.length; j++) {
                var item = itemForms.items.items[j];

                if (!item.submitValue) {
                    continue;
                }
                if (item.diySetValue) {
                    item.diySetValue(data[item.getName()]);
                } else {
                    item.setValue(data[item.getName()]);
                }
            }
        }
    },
    getValue: function () {
        var me = this, data = {clazz: 'com.qpp.cgp.domain.product.config.composing.parameter.TextParameter'};
        var items = me.items.items;
        for (var i = 0; i < items.length; i++) {
            var itemForms = items[i];
            for (var j = 0; j < itemForms.items.items.length; j++) {
                var item = itemForms.items.items[j];

                if (!item.submitValue) {
                    continue;
                }
                if (item.diyGetValue) {
                    data[item.getName()] = item.diyGetValue();
                } else {
                    data[item.getName()] = item.getValue();
                }
            }
        }
        data['productConfigImpositionId'] = parseInt(JSGetQueryString('impositionId'));
        return data;
    }
})
