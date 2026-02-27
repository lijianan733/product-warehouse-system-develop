/**
 * Created by nan on 2021/5/25
 */
Ext.define('CGP.product.view.productconfig.productdesignconfig.view.pcspreprocess.view.gridpcstemplateitem.view.ItemProcesses', {
        extend: 'Ext.ux.grid.GridWithCRUD',
        alias: 'widget.itemprocesses',
        title: i18n.getKey('ItemProcesses'),
        rawData: null,//加载的初始数据源
        listeners: {
            afterrender: function () {
                var page = this;
                if (JSGetQueryString('mvtType') != 'mmvt') {
                    var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');
                    var productId = builderConfigTab.productId;
                    var isLock = JSCheckProductIsLock(productId);
                    if (isLock) {
                        JSLockConfig(page);
                    }
                }
            }
        },
        isValid: function () {
            return true;
        },
        tbar: {
            hiddenButtons: ['read', 'clear', 'config', 'help', 'export', 'import'],
            btnDelete: {
                xtype: 'displayfield',
                hidde: false,
                flex: 1,
                disabled: false,
                value: '<font color="red">对ItemTemplate进一步处理,修改ItemTemplate可能影响该配置</font>'
            }
        },
        getValue: function () {
            var me = this;
            if (me.rendered == true) {
                var result = [];
                for (var i = 0; i < me.store.getCount(); i++) {
                    var item = me.store.getAt(i);
                    result.push(item.getData());
                }
                return {
                    itemProcesses: result
                };
            } else {
                return {
                    itemProcesses: me.rawData
                }
            }
        },
        setValue: function (data) {
            var me = this;
            console.log(data);
            if (data) {
                me.rawData = data.itemProcesses;
                me.store.proxy.data = (Ext.clone(me.rawData) || []);
                me.store.load();
            }
        },
        initComponent: function () {
            var me = this;
            me.store = Ext.create('Ext.data.Store', {
                fields: [
                    {
                        name: 'selector',
                        type: 'string'
                    },
                    {
                        name: 'sortOrder',
                        type: 'number'
                    },
                    {
                        name: 'fieldName',
                        type: 'string'
                    },
                    {
                        name: 'fieldValue',
                        type: 'object'
                    },
                    {
                        name: 'operator',
                        type: 'string'
                    }
                ],
                proxy: {
                    type: 'memory'
                }
            });
            me.columns = [
                {
                    dataIndex: 'selector',
                    name: 'selector',
                    width: 350,
                    sortable: false,
                    text: i18n.getKey('selector')
                },
                {
                    dataIndex: 'operator',
                    name: 'operator',
                    width: 200,
                    sortable: false,
                    text: i18n.getKey('operator'),
                    renderer: function (value, metaData, record) {
                        var data = {
                            'add': i18n.getKey('add'),
                            'insert': i18n.getKey('insert'),
                            'delete': i18n.getKey('delete'),
                            'update': i18n.getKey('replace')
                        };
                        if (record.raw.fieldName) {
                            return data[value] + '[' + record.raw.fieldName + ']'
                        } else {
                            return data[value];
                        }
                    }
                },
                {
                    dataIndex: 'sortOrder',
                    name: 'sortOrder',
                    width: 100,
                    sortable: false,
                    text: i18n.getKey('index')
                },
                {
                    dataIndex: 'fieldValue',
                    name: 'fieldValue',
                    sortable: false,
                    flex: 1,
                    xtype: 'valueexcomponentcolumn',
                    canChangeValue: false,//是否可以通过编辑改变record的
                    text: i18n.getKey('attribute') + i18n.getKey('value'),
                }
            ];
            me.winConfig = {
                winTitle: i18n.getKey('itemProcess'),
                formConfig: {
                    width: 500,
                    defaults: {
                        margin: '10 25 5 45',
                        width: 400,
                        allowBlank: false
                    },
                    items: [
                        {
                            xtype: 'combo',
                            name: 'operator',
                            itemId: 'operator',
                            valueField: 'value',
                            displayField: 'display',
                            editable: false,
                            value: 'update',
                            fieldLabel: i18n.getKey('operator'),
                            store: Ext.create('Ext.data.Store', {
                                fields: ['value', 'display'],
                                data: [{
                                    value: 'add',
                                    display: i18n.getKey('add')
                                }, {
                                    value: 'insert',
                                    display: i18n.getKey('insert'),
                                }, {
                                    value: 'delete',
                                    display: i18n.getKey('delete')
                                }, {
                                    value: 'update',
                                    display: i18n.getKey('replace')
                                },],
                            }),
                            listeners: {
                                change: function (combo, newValue, oldValue) {
                                    var fieldName = combo.ownerCt.getComponent('fieldName');
                                    var fieldValue = combo.ownerCt.getComponent('fieldValue');
                                    if (newValue == 'delete') {
                                        //隐藏 隐藏
                                        fieldName.hide();
                                        fieldName.setDisabled(true);
                                        fieldValue.hide();
                                        fieldValue.setDisabled(true);
                                    } else if (newValue == 'add') {
                                        //显示 显示
                                        fieldName.show();
                                        fieldName.setDisabled(false);
                                        fieldValue.show();
                                        fieldValue.setDisabled(false);
                                    } else if (newValue == 'insert') {
                                        //隐藏 显示
                                        fieldName.hide();
                                        fieldName.setDisabled(true);
                                        fieldValue.show();
                                        fieldValue.setDisabled(false);
                                    } else if (newValue == 'update') {
                                        //隐藏 显示
                                        fieldName.hide();
                                        fieldName.setDisabled(true);
                                        fieldValue.show();
                                        fieldValue.setDisabled(false);
                                    }
                                }
                            }
                        },
                        {
                            xtype: 'numberfield',
                            name: 'sortOrder',
                            itemId: 'sortOrder',
                            minValue: 0,
                            value: 0,
                            fieldLabel: i18n.getKey('index'),
                        },
                        {
                            xtype: 'jsonpathselector',
                            name: 'selector',
                            itemId: 'selector',
                            editable: false,
                            valueField: 'value',
                            displayField: 'display',
                            fieldLabel: i18n.getKey('selector'),
                            rawData: null,
                            rootName: 'layers',
                            getCurrentData: function () {
                                var itemProcess = me;
                                var newData = itemProcess.ownerCt.getComponent('itemTemplate').getValue();
                                newData = newData.itemTemplate;
                                return newData;
                            }
                        },
                        {
                            xtype: 'textfield',
                            name: 'fieldName',
                            itemId: 'fieldName',
                            minValue: 0,
                            allowBlank: true,
                            hidden: true,
                            disabled: true,
                            fieldLabel: i18n.getKey('attribute') + i18n.getKey('name'),
                        },
                        {
                            xtype: 'valueexfield',
                            name: 'fieldValue',
                            itemId: 'fieldValue',
                            fieldLabel: i18n.getKey('attribute') + i18n.getKey('value'),
                            value: {
                                clazz: "com.qpp.cgp.value.ExpressionValueEx",
                                constraints: [],
                                expression: {
                                    clazz: "com.qpp.cgp.expression.Expression",
                                    expression: "function expression(input){" +
                                        "var itemQty= input.context.itemQty;var titleArray = [];" +
                                        "for(var i = 0;i < itemQty;i++){titleArray.push('Tile'+(i+1))}return titleArray}",
                                    expressionEngine: "JavaScript",
                                    inputs: [],
                                    resultType: "Array",
                                },
                                type: "Array",
                            },
                            commonPartFieldConfig: {
                                expressionConfig: {//配置最里层的表达式编写组件配置
                                    contentAttributeStore: Ext.data.StoreManager.get('contentAttributeStore'),
                                },
                                defaultValueConfig: {
                                    type: 'Array',
                                    clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                                    typeSetReadOnly: true,
                                    clazzSetReadOnly: false,
                                }
                            }
                        }
                    ]
                },
            }
            me.callParent();
        }
    }
)
