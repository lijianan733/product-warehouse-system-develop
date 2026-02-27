/**
 * Created by nan on 2020/6/22.
 */
Ext.define('CGP.compose.pageconfig.view.PCConfigFieldSet', {
    extend: 'Ext.ux.form.field.UxFieldSet',
    alias: 'widget.pcconfigfieldset',
    collapsible: false,
    border: '1 0 0 0 ',
    defaultType: 'displayfield',
    layout: 'anchor',
    defaults: {
        labelAlign: 'left',
        labelWidth: 150,
        msgTarget: 'side',
        width: 500,
    },
    getName: function () {
        return 'pagePCGenerateConfig';
    },
    getValue: function () {
        var me = this;
        var result = {};
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.disabled == false) {
                if (item.itemId == 'contentFilters') {
                    result[item.getName()] = item.getSubmitValue();
                } else {
                    result[item.getName()] = item.getValue();
                }
            }
        }
        return result;
    },
    setValue: function (data) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (data[item.getName()]) {
                if (item.itemId == 'contentFilters') {
                    item.setSubmitValue(data[item.getName()]);
                } else {
                    item.setValue(data[item.getName()]);
                }
            }
        }
    },
    setReadOnly: function (readOnly) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            me.items.items[i].setReadOnly(readOnly);
        }
    },
    items: [
        {
            name: 'clazz',
            xtype: 'combo',
            editable: false,
            value: 'com.qpp.page.page.config.FinalizePageContentGenerateConfig',
            store: Ext.create('Ext.data.Store', {
                fields: ['value', 'display'],
                data: [
                    {
                        value: 'com.qpp.page.page.config.FinalizePageContentGenerateConfig',
                        display: '直接获取'
                    },
                    {
                        value: 'com.qpp.page.page.config.PaintPageContentGenerateConfig',
                        display: '数据绘制'
                    },
                    {
                        value: 'com.qpp.page.page.config.AutomatedPageContentGenerateConfig',
                        display: '自动识别'
                    }
                ]
            }),
            displayField: 'display',
            valueField: 'value',
            fieldLabel: 'PC生成方式',
            itemId: 'clazz',
            listeners: {
                change: function (combo, newValue, oldValue) {
                    var container = combo.ownerCt;
                    var pageContentSelector = container.getComponent('pageContentSelector');
                    var defaultPage = container.getComponent('defaultPage');
                    var contentFilters = container.getComponent('contentFilters');
                    if (newValue == 'com.qpp.page.page.config.FinalizePageContentGenerateConfig') {
                        pageContentSelector.show();
                        pageContentSelector.setDisabled(false);
                        defaultPage.show();
                        defaultPage.setDisabled(false);
                        contentFilters.hide();
                        contentFilters.setDisabled(true);
                    } else {
                        pageContentSelector.hide();
                        pageContentSelector.setDisabled(true);
                        defaultPage.hide();
                        defaultPage.setDisabled(true);
                        contentFilters.show();
                        contentFilters.setDisabled(false);
                        contentFilters._grid.getView().refresh();
                    }
                }
            },
            tipInfo: JSTransformHtml(JSCreateListDom([
                '直接获取：直接使用指定jsonPath取出的图片作为PC',
                '数据绘制：根据数据操作对PCS进行处理作为PC',
                '自动识别：PCS中存在UploadPicture组件，则会使用该组件上传的图片，否则使用数据绘制']))
        },
        {
            name: 'pageContentSelector',
            xtype: 'textarea',
            allowBlank: false,
            emptyText: '如：$.layers[0].items[0].printFile',
            fieldLabel: i18n.getKey('选择器'),
            value: '$.layers[?(@.tags[0]==\'4c\')].items[0].items[0].imageName',
            itemId: 'pageContentSelector'
        },
        {
            name: 'defaultPage',
            xtype: 'fileuploadv2',
            valueUrlType: 'part',   //完整路径 full, 部分路径 part, 文件信息 object
            fieldLabel: i18n.getKey('默认定制'),
            itemId: 'defaultPage',
            tipInfo: '当使用选择器的jsonPath无法找对应数据时,使用该配置的文件作为PC'
        },
        {
            name: 'contentFilters',
            xtype: 'gridfieldwithcrudv2',
            fieldLabel: i18n.getKey('数据操作'),
            itemId: 'contentFilters',
            width: 1000,
            hidden: true,
            disabled: true,
            msgTarget: 'side',
            allowBlank: true,
            gridConfig: {
                bodyStyle: 'overflow-x:hidden;overflow-y:scroll',
                store: {
                    autoSync: true,
                    fields: [
                        {name: 'selector', type: 'string'},
                        {name: 'operator', type: 'string'},
                        {name: 'sortOrder', type: 'int'},
                        {name: 'fieldName', type: 'string'},
                        {name: 'fieldValue', type: 'string'},
                        {name: 'isAppend', type: 'boolean'}
                    ],
                    data: [
                        {
                            "selector": "$..[?(@.clazz=='BackgroundWidget')]",
                            "operator": "UM",
                            "fieldName": "props",
                            "fieldValue": "{\"preserveAspectRatio\":\"xMidYMid slice\"}",
                            "sortOrder": 1,
                            "isAppend": false
                        },
                        {
                            "selector": "$.layers[?(@.readOnly==true)]",
                            "operator": "D",
                            "sortOrder": 2,
                            "isAppend": false
                        }
                    ]
                },
                height: 350,
                columns: [
                    {
                        text: i18n.getKey('selector'),
                        dataIndex: 'selector',
                        width: 150,
                        renderer: function (value) {
                            return JSAutoWordWrapStr(value);
                        }
                    },
                    {
                        text: i18n.getKey('operator'),
                        width: 100,
                        dataIndex: 'operator',
                        renderer: function (value) {
                            var data = {
                                'D': 'D(删除)',
                                'U': 'U(修改或者创建)',
                                'UM': 'UM(修改)',
                                'C': 'C(创建)'
                            };
                            return data[value]
                        }
                    },
                    {
                        text: i18n.getKey('sortOrder'),
                        dataIndex: 'sortOrder',
                        width: 80,
                        sortable: true,
                    },
                    {
                        text: i18n.getKey('attributeName'),
                        width: 100,
                        dataIndex: 'fieldName',
                        renderer: function (value) {
                            return JSAutoWordWrapStr(value);
                        }
                    },
                    {
                        text: i18n.getKey('attributeValue'),
                        dataIndex: 'fieldValue',
                        flex: 1,
                        renderer: function (value) {
                            return JSAutoWordWrapStr(value);
                        }
                    }
                ]
            },
            winConfig: {
                formConfig: {
                    items: [
                        {
                            name: 'sortOrder',
                            itemId: 'sortOrder',
                            allowBlank: false,
                            xtype: 'numberfield',
                            minValue: 0,
                            value: 0,
                            fieldLabel: i18n.getKey('sortOrder')
                        },
                        {
                            name: 'operator',
                            itemId: 'operator',
                            allowBlank: false,
                            xtype: 'combo',
                            editable: false,
                            store: Ext.create('Ext.data.Store', {
                                fields: ['value', 'display'],
                                data: [{
                                    value: 'D',
                                    display: 'D(删除)'
                                }, {
                                    value: 'U',
                                    display: 'U(修改或者创建)'
                                }, {
                                    value: 'UM',
                                    display: 'UM(修改)'
                                }, {
                                    value: 'C',
                                    display: 'C(创建)'
                                }]
                            }),
                            displayField: 'display',
                            value: 'D',
                            valueField: 'value',
                            fieldLabel: i18n.getKey('operator'),
                            listeners: {
                                change: function (combo, newValue, oldValue) {
                                    var form = combo.ownerCt;
                                    var isAppend = form.getComponent('isAppend');
                                    var fieldValue = form.getComponent('fieldValue');
                                    var fieldName = form.getComponent('fieldName');
                                    fieldName.show();
                                    fieldName.setDisabled(false);
                                    if (newValue == 'U') {
                                        isAppend.setValue(true);
                                    } else {
                                        isAppend.setValue(false);
                                    }
                                    if (newValue == 'D') {
                                        fieldValue.hide();
                                        fieldValue.setDisabled(true);
                                        fieldName.hide();
                                        fieldName.setDisabled(true);
                                        /*
                                                                        fieldName.setAllowBlank(false);
                                        */

                                    } else {
                                        fieldValue.show();
                                        fieldValue.setDisabled(false);
                                        if (newValue == 'U') {
                                            /*         fieldName.allowBlank = true;
                                                     fieldName.labelSeparator = ':';
                                                     fieldName.setFieldLabel(i18n.getKey('attributeName'));
                                                     fieldName.isValid();*/
                                        } else if (newValue == 'UM') {
                                        } else if (newValue == 'C') {
                                            /*      fieldName.allowBlank = false;
                                                  fieldName.labelSeparator = ':<span style="color: rgb(255, 0, 0); padding-left: 2px;">*</span>';
                                                  fieldName.setFieldLabel(i18n.getKey('attributeName'));*/
                                        }
                                    }
                                }
                            }
                        },
                        {
                            name: 'selector',
                            itemId: 'selector',
                            allowBlank: true,
                            emptyText: '如：$.layers[0].items[0].printFile',
                            xtype: 'textarea',
                            fieldLabel: i18n.getKey('selector')

                        },
                        {
                            name: 'fieldName',
                            itemId: 'fieldName',
                            allowBlank: true,
                            hidden: true,
                            disabled: true,
                            xtype: 'textfield',
                            fieldLabel: i18n.getKey('attributeName')
                        },
                        {
                            name: 'fieldValue',
                            itemId: 'fieldValue',
                            allowBlank: false,
                            xtype: 'textarea',
                            hidden: true,
                            disabled: true,
                            fieldLabel: i18n.getKey('attributeValue')
                        },
                        {
                            name: 'isAppend',
                            itemId: 'isAppend',
                            allowBlank: false,
                            xtype: 'combo',
                            hidden: true,
                            disabled: true,
                            editable: false,
                            value: false,
                            store: Ext.create('Ext.data.Store', {
                                fields: ['value', 'display'],
                                data: [{
                                    value: true,
                                    display: 'true'
                                }, {
                                    value: 'false',
                                    display: 'false'
                                }]
                            }),
                            displayField: 'display',
                            valueField: 'value',
                            fieldLabel: i18n.getKey('isAppend')
                        }
                    ],
                    listeners: {
                        afterrender: function () {
                            var me = this;
                            //自动为sortOrder赋值
                            if (Ext.isEmpty(me.ownerCt.record)) {
                                var sortOrder = 0;
                                me.ownerCt.outGrid.store.data.items.forEach(function (item) {
                                    if (item.raw.sortOrder >= sortOrder) {
                                        sortOrder = item.raw.sortOrder + 1;
                                    }
                                });
                                me.setValue({
                                    sortOrder: sortOrder,
                                    operator: 'D'
                                });
                            }
                        }
                    }
                }
            }
        },
    ]
})
