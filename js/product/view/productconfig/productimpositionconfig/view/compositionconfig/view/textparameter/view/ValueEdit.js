/**
 * Created by miao on 2021/6/09.
 */
Ext.Loader.syncRequire([
    'CGP.common.condition.view.ConditionFieldContainer'
])
Ext.define("CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.textparameter.view.ValueEdit", {
    extend: "Ext.form.Panel",
    requires: [],
    autoScroll: true,
    leftAttributes: null,
    controller: null,
    defaults: {
        margin: '5 25',
        allowBlank: false
    },
    initComponent: function () {
        var me = this;

        me.items = [
            {
                xtype: 'textfield',
                name: 'description',
                itemId: 'description',
                fieldLabel: i18n.getKey('description'),
                width: 400,
            },
            {
                xtype: 'container',
                itemId: 'value',
                name: 'value',
                layout: 'hbox',
                getValue: function () {
                    var me = this;
                    return me.getComponent('value').getValue();
                },
                setValue: function (data) {
                    var me = this;
                    me.getComponent('value').setValue(data);
                },
                isValid: function () {
                    var me = this;
                    return me.getComponent('value').isValid();
                },
                getName: function () {
                    var me = this;
                    return me.getComponent('value').getName();
                },
                items: [
                    Ext.create('CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.textparameter.view.ValueContainer', {
                        name: 'value',
                        itemId: 'value',
                        allowBlank: false,
                        controller: me.controller,
                    }),
                    {
                        xtype: 'container',
                        width: 120,
                        height: '100%',
                        margin: '0 0 0 5',
                        layout: {
                            type: 'vbox',
                       /*     align: 'center',
                            pack: 'center'*/
                        },
                        items: [
                            {
                                xtype: 'button',
                                iconCls: 'icon_multilangual',
                                width: 120,
                                itemId: 'multiLanguage_btn',
                                ui: 'default-toolbar-small',
                                text: '配置多语言',
                                handler: function (btn) {
                                    var valueTemplate = btn.ownerCt.ownerCt;
                                    var form = valueTemplate.ownerCt;
                                    var multilingualValues = form.getComponent('multilingualValues');
                                    var defaultValue = valueTemplate.getValue();
                                    var localAttributeOptionStore = Ext.create('Ext.data.Store', {
                                        proxy: {
                                            type: 'memory'
                                        },
                                        fields: [
                                            'languageCode',
                                            'value'
                                        ],
                                        data: Ext.clone(multilingualValues.getValue())
                                    })
                                    var win = Ext.create('Ext.window.Window', {
                                        title: '值(多语言)',
                                        modal: true,
                                        constrain: true,
                                        layout: 'fit',
                                        height: 300,
                                        width: 800,
                                        multilingualValues: multilingualValues,
                                        items: [
                                            {
                                                xtype: 'gridwithcrud',
                                                name: 'multilingualValues',
                                                itemId: 'multilingualValues',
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
                                                    },
                                                    {
                                                        xtype: 'auto_bread_word_column',
                                                        text: i18n.getKey('值'),
                                                        dataIndex: 'value',
                                                        flex: 1,
                                                        renderer: function (value) {
                                                            var arr = [
                                                                {
                                                                    title: '类型',
                                                                    value: value.clazz == 'com.qpp.cgp.domain.executecondition.operation.value.FixValue' ? '固定值' : '表达式'
                                                                },
                                                                {
                                                                    title: '值',
                                                                    value: value.value || value.calculationExpression
                                                                }
                                                            ];
                                                            return JSCreateHTMLTable(arr, 'left')
                                                        }
                                                    },
                                                ],
                                                identityField: 'languageCode',
                                                winConfig: {
                                                    layout: 'fit',
                                                    formConfig: {
                                                        isValidForItems: true,
                                                        useForEach: true,
                                                        layout: {
                                                            type: 'vbox'
                                                        },
                                                        items: [
                                                            {
                                                                xtype: 'language_code_gridcombo',
                                                                name: 'languageCode',
                                                                itemId: 'languageCode',
                                                                width: 450,
                                                                fieldLabel: i18n.getKey('语言'),
                                                            },
                                                            {
                                                                xtype: 'value_container',
                                                                name: 'value',
                                                                itemId: 'value',
                                                                width: 650,
                                                                allowBlank: false,
                                                                controller: me.controller,
                                                                getName: function () {
                                                                    return this.name;
                                                                }
                                                            },
                                                        ],
                                                        listeners: {
                                                            afterrender: function () {
                                                                var form = this;
                                                                var win = form.ownerCt;
                                                                if (Ext.isEmpty(win.record) && defaultValue) {
                                                                    form.setValue({
                                                                        value: defaultValue
                                                                    })
                                                                    console.log(defaultValue)
                                                                }
                                                            }
                                                        }
                                                    },
                                                },
                                            }
                                        ],
                                        bbar: {
                                            xtype: 'bottomtoolbar',
                                            saveBtnCfg: {
                                                handler: function (btn) {
                                                    var win = btn.ownerCt.ownerCt;
                                                    var multilingualValues = win.getComponent('multilingualValues');
                                                    var arr = multilingualValues.store.proxy.data;
                                                    win.multilingualValues.setValue(arr);
                                                    win.close();
                                                }
                                            }
                                        }
                                    });
                                    win.show();
                                }
                            },
                            {
                                xtype: 'displayfield',
                                itemId: 'countInfo2',
                                id: 'countInfo2',
                                hidden: true,
                                fieldStyle: {
                                    'color': 'red',
                                    'font-weight': 'bold'
                                },
                                html: `<div  style="font-weight: bold;height: 120px;width:110px;color: red">未配置</div>`
                            },
                        ]
                    }
                ]
            },
            {
                xtype: 'hiddenfield',
                itemId: 'multilingualValues',
                name: 'multilingualValues',
                rawData: null,
                getValue: function () {
                    return this.rawData;
                },
                setValue: function (data) {
                    this.rawData = data;
                    var form = me;
                    var btn = null;
                    if (form.rendered == true) {
                        btn = form.down('[itemId=multiLanguage_btn]');
                    }
                    if (Ext.isEmpty(data)) {
                        Ext.getCmp('countInfo2').update(`<div  style="font-weight: bold;height: 120px;color: red;">未配置</div>`);
                        btn?.setIconCls('icon_multilangual')
                        btn?.el.dom.setAttribute('data-qtip', `未配置`);
                    } else {
                        var code = data.map(function (item) {
                            return item.languageCode;
                        });
                        Ext.getCmp('countInfo2').update(`<div  style="font-weight: bold;height: 120px;color: green;word-wrap: break-word;">已配置: ${code.toString()}</div>`);
                        btn?.setIconCls('icon_multilangual_finish')
                        btn?.el.dom.setAttribute('data-qtip', `已配置: ${code.toString()}`);
                    }
                }
            },
            {
                xtype: 'conditionfieldcontainer',
                name: 'condition',
                itemId: 'condition',
                labelAlign: 'top',
                width: '100%',
                height: 350,
                margin: '5 25 25 25',
                allowBlank: true,
                rawData: null,
                allowElse: false,//默认不使用else选项
                contentAttributeStore: Ext.data.StoreManager.lookup('contentAttributeStore'),
                functionTemplate: null,
                fieldLabel: i18n.getKey('condition'),
                customConditionPanelConfig: {
                    tbarConfig: {
                        displayfieldCfg: null,
                        expressionTestCfg: null,
                        usetemplatebtnCfg: null,
                        helpInfoCfg: null,
                        editExpressionCfg: {
                            xtype: 'button',
                            text: '编辑表达式',
                            itemId: 'edit',
                            iconCls: 'icon_edit',
                            handler: function (btn) {
                                var customConditionPanel = btn.up('[itemId=leftPanel]');
                                var str = customConditionPanel.down('textarea').getValue();
                                //控制自定义文字参数里面的配置,重新配置一个store,隐藏id类型的上下文
                                var contentAttributeStore = Ext.data.StoreManager.get('contentAttributeStore');
                                var win = Ext.create('CGP.common.condition.view.customexpression.CustomConditionWindow', {
                                    animateTarget: btn.el,//动画的起点
                                    initData: str,
                                    contentPanel: {
                                        skuIdContextPanelCfg: {
                                            hidden: true,
                                        }
                                    },
                                    contentAttributeStore: contentAttributeStore,
                                    saveHandler: function (str) {
                                        var me = this;
                                        customConditionPanel.diySetValue(str);
                                    }
                                });
                                win.show()
                            }
                        }
                    },
                }
            },
        ];
        me.callParent(arguments);
    },
    listeners: {
        afterrender: function (comp) {
            if (!Ext.isEmpty(comp.data)) {
                comp.setValue(comp.data);
            }
        }
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        me.items.items.forEach(function (item) {
            if (item.rendered && !item.allowBlank && item.isValid() == false) {
                isValid = false;
            }
        });
        return isValid;
    },
    setValue: function (data) {
        var me = this;
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (item.name) {
                item.setValue(data[item.name]);
            }
        })
    },
    getValue: function () {
        var me = this, data = {};
        var items = me.items.items;

        Ext.Array.each(items, function (item) {
            if (item.name) {
                data[item.name] = item.getValue();
            }
        });
        return data;
    }
});

