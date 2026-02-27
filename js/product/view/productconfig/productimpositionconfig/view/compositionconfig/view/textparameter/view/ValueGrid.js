/**
 * Created by miao on 2021/6/09.
 */
Ext.define('CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.textparameter.view.ValueGrid', {
    extend: "Ext.ux.form.field.GridFieldExtendContainer",
    valueSource: 'storeProxy',//从proxy中取值需配置该属性
    controller: null,
    recordData: null,
    innerParamsIndex: 0,
    initComponent: function () {
        var me = this;
        var controller = me.controller;
        var gridStore = Ext.create('CGP.product.view.productconfig.productimpositionconfig.view.compositionconfig.view.textparameter.store.ParameterValue', {});
        me.gridConfig = {
            tbar: [
                {
                    xtype: 'displayfield',
                    value: i18n.getKey('value'),
                    width: 20,
                    fieldStyle: 'color:green;font-weight: bold'
                },
                {
                    text: i18n.getKey('add'),
                    itemId: 'add',
                    disabled: true,
                    iconCls: 'icon_add',
                    handler: function (el) {
                        var grid = el.ownerCt.ownerCt;
                        controller.showValueEdit(me, null, controller);
                    }
                }
            ],
            flex: 1,
            multiSelect: true,
            selType: 'checkboxmodel',
            store: gridStore,
            defaults: {
                width: 60
            },
            columns: [
                {xtype: 'rownumberer'},
                {
                    xtype: 'actioncolumn',
                    itemId: 'actioncolumn',
                    width: 60,
                    sortable: false,
                    resizable: false,
                    menuDisabled: true,
                    items: [
                        {
                            iconCls: 'icon_edit icon_margin',
                            itemId: 'actionedit',
                            tooltip: 'Edit',
                            handler: function (view, rowIndex, colIndex) {
                                var store = view.getStore();
                                var record = store.getAt(rowIndex);
                                var index = store.pageSize * (store.currentPage - 1) + rowIndex;
                                controller.showValueEdit(me, record.raw, controller, index);
                            }
                        },
                        {
                            iconCls: 'icon_remove icon_margin',
                            itemId: 'actionremove',
                            tooltip: 'Remove',
                            handler: function (view, rowIndex, colIndex) {
                                var store = view.getStore();
                                var index = store.pageSize * (store.currentPage - 1) + rowIndex
                                Ext.Array.splice(store.proxy.data, index, 1);
                                store.load();
                                controller.setRecordValueMapping(me, store.proxy.data);
                            }
                        }
                    ]
                },
                {
                    xtype: 'componentcolumn',
                    dataIndex: 'multilingualValues',
                    width: 45,
                    renderer: function (value, metadata, record) {
                        if (Ext.isEmpty(value)) {
                            return {
                                xtype: 'button',
                                iconCls: 'icon_multilangual',
                                componentCls: 'btnOnlyIconV2',
                                tooltip: `未配置`
                            }
                        } else {
                            var code = value.map(function (item) {
                                return item.languageCode;
                            });
                            return {
                                xtype: 'button',
                                iconCls: 'icon_multilangual_finish',
                                componentCls: 'btnOnlyIconV2',
                                tooltip: `已配置: ${code.toString()}`
                            }
                        }
                    }
                },
                {
                    xtype: 'auto_bread_word_column',
                    header: i18n.getKey('value'),
                    dataIndex: 'value',
                    width: 250,
                    sortable: false,
                    renderer: function (value, metadata, record) {
                        var result = value.value || value.calculationExpression;
                        return result;
                    }
                },

                {
                    header: i18n.getKey('description'),
                    dataIndex: 'description',
                    width: 350,
                    sortable: false,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    xtype: 'componentcolumn',
                    header: i18n.getKey('condition'),
                    dataIndex: 'condition',
                    flex: 1,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="查看condition"';
                        if (Ext.isEmpty(value)) {
                            return "";
                        }
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#" id="click-condition" style="color: blue">查看</a>',
                            listeners: {
                                render: function (display) {
                                    var clickElement = document.getElementById('click-condition');
                                    clickElement.addEventListener('click', function () {
                                        controller.showCondition(value);
                                    }, false);
                                }
                            }
                        }

                    }
                }

            ],
            bbar: {
                xtype: 'pagingtoolbar',
                store: gridStore,
            }
        };
        me.callParent(arguments);
    },
    refreshData: function (record, index) {
        var me = this;
        me.innerParamsIndex = index;
        me.recordData = record.getData();
        me.getGrid().store.proxy.data = [];
        var data = me.recordData['valueMappings'];
        me.setSubmitValue(data);
    }
})