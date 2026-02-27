/**
 * @Description:
 * @author nan
 * @date 2024/2/26
 */
Ext.Loader.syncRequire([
    'CGP.common.condition.ConditionFieldV3'
]);
Ext.define('CGP.materialmvt.view.BatchCreateMMVTWin', {
    extend: 'Ext.window.Window',
    layout: 'fit',
    modal: true,
    constrain: true,
    title: '批量新建MMVT',
    width: 1200,
    height: 500,
    outGrid: null,
    contextStore: null,
    materialId: null,
    materialClazz: null,
    bbar: {
        xtype: 'bottomtoolbar',
        saveBtnCfg: {
            handler: function (btn) {
                var win = btn.ownerCt.ownerCt;
                if (win.isValid()) {
                    var data = win.getValue();
                    win.bathCreate(data);
                }
            }
        }
    },
    isValid: function () {
        var me = this;
        var grid = me.items.items[0];
        var colCount = grid.columns.length;
        var isValid = true;
        if (grid.store.getCount() == 0) {
            isValid = false;
        } else {
            for (var i = 0; i < grid.store.getCount(); i++) {
                var rowId = grid.store.getAt(i).get('rowId');
                for (var j = 0; j < colCount; j++) {
                    var editor = Ext.ComponentQuery.query('[itemId=' + (rowId + '_' + j) + ']')[0];
                    if (editor && editor.isValid() == false) {
                        isValid = false;
                    }
                }
            }
        }
        return isValid;
    },
    bathCreate: function (data) {
        var me = this;
        me.setLoading(true);
        setTimeout(function () {
            var url = adminPath + 'api/materialMvts/batchSave';
            JSAjaxRequest(url, "POST", false, data, i18n.getKey('addsuccessful'), function (request, success, response) {
                if (success) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    if (responseText.success) {
                        me.outGrid.store.load();
                        me.close();
                    }
                }
                me.setLoading(false);
            })
        }, 100);
    },
    getValue: function () {
        var me = this;
        var grid = me.items.items[0];
        var colCount = grid.columns.length;
        var result = [];
        for (var i = 0; i < grid.store.getCount(); i++) {
            var record = grid.store.getAt(i);
            var rowId = record.get('rowId');
            var item = {
                material: {
                    _id: me.materialId,
                    clazz: me.materialClazz
                },
                clazz: 'com.qpp.cgp.domain.bom.MaterialMvt',
            };
            for (var j = 0; j < colCount; j++) {
                var editor = Ext.ComponentQuery.query('[itemId=' + (rowId + '_' + j) + ']')[0];
                if (editor) {
                    //处理特殊的字段
                    if (editor.name == 'conditionDTO') {
                        var conditionDTO = editor.getValue();
                        if (conditionDTO) {
                            item['conditionDTO'] = conditionDTO;
                            item['condition'] = editor.getExpression();
                        }
                    } else {
                        if (editor.diyGetValue) {
                            item[editor.name] = editor.diyGetValue();
                        } else {
                            item[editor.name] = editor.getValue();
                        }
                    }
                }
            }
            result.push(item);
        }
        return result;
    },
    constructor: function () {
        var me = this;
        me.callParent(arguments);
        //定义同上功能按钮
        Ext.define('sameUpBtn', {
            extend: 'Ext.button.Button',
            alias: 'widget.sameupbtn',
            tooltip: '同上',
            text: '同上',
            width: 24,
            margin: '0 2 0 2',
            win: me,
            record: null,//所在行对应的记录
            componentCls: 'btnOnlyIconV2',
            iconCls: 'icon_copyCmpTitleInfo',
            handler: function (btn) {
                var editor = btn.ownerCt.items.items[0];
                var colIndex = Number(editor.itemId.split('_')[1]);
                var currentRecord = btn.record;
                var store = currentRecord.store;
                var upRecordIndex = store.indexOfTotal(currentRecord);
                var upRecord = store.getAt(upRecordIndex - 1);
                if (upRecord) {
                    var rowId = upRecord.get('rowId');
                    var upEditor = Ext.ComponentQuery.query('[itemId=' + (rowId + '_' + colIndex) + ']')[0];
                    if (upEditor) {
                        var data = '';
                        if (upEditor.diyGetValue) {
                            data = upEditor.diyGetValue()
                        } else {
                            data = upEditor.getValue()
                        }
                        data = Ext.clone(data);
                        if (editor.diySetValue) {
                            editor.diySetValue(data);
                        } else {
                            editor.setValue(data);
                        }
                    }
                }
            }
        })
    },
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('batch') + i18n.getKey('create') + i18n.getKey("MMVT");
        var contextStore = me.contextStore;
        var localStore = Ext.create('Ext.data.Store', {
            fields: [
                {
                    name: '_id',
                    type: 'string',
                    useNull: true
                },
                {
                    name: 'material',
                    type: 'object'
                },
                //行上数据的唯一标识
                {
                    name: 'rowId',
                    type: 'string'
                },
                {
                    name: 'name',
                    type: 'string'
                },
                {
                    name: 'code',
                    type: 'string'
                },
                {
                    name: 'clazz',
                    type: 'string',
                }, {
                    name: 'materialViewType',
                    type: 'object'
                },
                {
                    name: 'pageContentQty',
                    type: 'object'
                }, {
                    name: 'condition',
                    type: 'object'
                }
            ],
            proxy: {

                type: 'memory'
            },
            data: [],
        });
        me.items = [
            {
                xtype: 'grid',
                viewConfig: {
                    markDirty: false,
                },
                store: localStore,
                tbar: [
                    {
                        xtype: 'button',
                        text: i18n.getKey('add'),
                        iconCls: 'icon_add',
                        count: 0,
                        handler: function (btn) {
                            var grid = btn.ownerCt.ownerCt;
                            grid.store.add({
                                clazz: 'com.qpp.cgp.domain.bom.MaterialMvt',
                                rowId: JSGetUUID('')
                            });
                        }
                    }
                ],
                columns: [
                    {
                        xtype: 'actioncolumn',
                        width: 35,
                        items: [
                            {
                                iconCls: 'icon_remove icon_margin',  // Use a URL in the icon config
                                tooltip: 'remove',
                                handler: function (gridView, rowIndex, colIndex, a, b, record) {
                                    var store = gridView.ownerCt.store;
                                    Ext.Msg.confirm('提示', '确定删除？', callback);

                                    function callback(id) {
                                        if (id === 'yes') {
                                            store.remove(record);
                                        }
                                    }
                                }
                            }
                        ]
                    },
                    {
                        dataIndex: 'name',
                        text: 'name',
                        width: 200,
                        sortable: false,
                        xtype: 'componentcolumn',
                        renderer: function (value, metadata, record, rowIndex, colIndex, store, gridView) {
                            var rowId = record.get('rowId');
                            return {
                                xtype: 'fieldcontainer',
                                layout: 'hbox',
                                items: [
                                    {
                                        xtype: 'textfield',
                                        name: 'name',
                                        itemId: rowId + '_' + colIndex,
                                        allowBlank: false,
                                        flex: 1,
                                    },
                                    {
                                        xtype: 'sameupbtn',
                                        record: record
                                    }
                                ]
                            }
                        }
                    },
                    {
                        dataIndex: 'displayName',
                        text: 'displayName',
                        width: 200,
                        sortable: false,
                        xtype: 'componentcolumn',
                        renderer: function (value, metadata, record, rowIndex, colIndex, store, gridView) {
                            var rowId = record.get('rowId');
                            return {
                                xtype: 'fieldcontainer',
                                layout: 'hbox',
                                items: [
                                    {
                                        xtype: 'textfield',
                                        name: 'displayName',
                                        itemId: rowId + '_' + colIndex,
                                        allowBlank: false,
                                        flex: 1,
                                    },
                                    {
                                        xtype: 'sameupbtn',
                                        record: record
                                    }
                                ]
                            }
                        }
                    },
                    {
                        xtype: 'componentcolumn',
                        dataIndex: 'code',
                        text: 'code',
                        width: 200,
                        sortable: false,
                        renderer: function (value, metadata, record, rowIndex, colIndex, store, gridView) {
                            var rowId = record.get('rowId');
                            return {
                                xtype: 'fieldcontainer',
                                layout: 'hbox',
                                items: [
                                    {
                                        xtype: 'textfield',
                                        name: 'code',
                                        itemId: rowId + '_' + colIndex,
                                        allowBlank: false,
                                        flex: 1,
                                    },
                                    {
                                        xtype: 'sameupbtn',
                                        record: record
                                    }
                                ]
                            }
                        }
                    },
                    {
                        xtype: 'componentcolumn',
                        dataIndex: 'materialViewType',
                        text: i18n.getKey('materialViewType'),
                        width: 200,
                        renderer: function (value, metadata, record, rowIndex, colIndex, store, gridView) {
                            var rowId = record.get('rowId');
                            var materialViewTypeStore = Ext.create('CGP.product.view.productconfig.productdesignconfig.store.MaterialViewType', {});
                            return {
                                xtype: 'fieldcontainer',
                                layout: 'hbox',
                                items: [
                                    {
                                        xtype: 'gridcombo',
                                        name: "materialViewType",
                                        itemId: rowId + '_' + colIndex,
                                        allowBlank: false,
                                        displayField: '_id',
                                        valueField: '_id',
                                        editable: false,
                                        flex: 1,
                                        store: materialViewTypeStore,
                                        matchFieldWidth: false,
                                        multiSelect: false,
                                        autoScroll: true,
                                        gridCfg: {
                                            height: 400,
                                            width: 550,
                                            autoScroll: true,
                                            columns: [
                                                {
                                                    text: i18n.getKey('id'),
                                                    width: 80,
                                                    dataIndex: '_id',
                                                },
                                                {
                                                    text: i18n.getKey('name'),
                                                    width: 180,
                                                    dataIndex: 'name',
                                                },
                                                {
                                                    text: i18n.getKey('description'),
                                                    flex: 1,
                                                    dataIndex: 'description',
                                                }
                                            ],
                                            bbar: {
                                                xtype: 'pagingtoolbar',
                                                store: materialViewTypeStore,
                                            }
                                        },
                                        filterCfg: {
                                            layout: {
                                                type: 'column'
                                            },
                                            defaults: {
                                                width: 170,
                                                isLike: false,
                                                padding: 2
                                            },
                                            items: [
                                                {
                                                    xtype: 'textfield',
                                                    fieldLabel: i18n.getKey('id'),
                                                    name: '_id',
                                                    isLike: false,
                                                    itemId: '_id',
                                                    labelWidth: 40
                                                },
                                                {
                                                    xtype: 'textfield',
                                                    fieldLabel: i18n.getKey('name'),
                                                    name: 'name',
                                                    itemId: 'name',
                                                    labelWidth: 40
                                                }
                                            ]
                                        },
                                        diyGetValue: function () {
                                            var me = this;
                                            var data = me.getArrayValue();
                                            return {
                                                _id: data._id,
                                                clazz: data.clazz
                                            };
                                        },
                                        diySetValue: function (data) {
                                            var me = this;
                                            me.setSubmitValue(data._id);
                                        }
                                    },
                                    {
                                        xtype: 'sameupbtn',
                                        record: record
                                    }
                                ]
                            }
                        }
                    },
                    {
                        xtype: 'componentcolumn',
                        dataIndex: 'pageContentQty',
                        text: i18n.getKey('pageContentQty'),
                        width: 250,
                        renderer: function (value, metadata, record, rowIndex, colIndex, store, gridView) {
                            var rowId = record.get('rowId');
                            return {
                                xtype: 'fieldcontainer',
                                layout: 'hbox',
                                items: [
                                    {
                                        xtype: 'valueexfield',
                                        allowBlank: true,
                                        flex: 1,
                                        name: 'pageContentQty',
                                        itemId: rowId + '_' + colIndex,
                                        commonPartFieldConfig: {
                                            expressionConfig: {//配置最里层的表达式编写组件配置
                                                contentAttributeStore: contextStore,
                                            },
                                            uxTextareaContextData: true,
                                            defaultValueConfig: {
                                                type: 'Number',
                                                clazz: 'com.qpp.cgp.value.ConstantValue',
                                                typeSetReadOnly: true,
                                                clazzSetReadOnly: false
                                            }
                                        }
                                    },
                                    {
                                        xtype: 'sameupbtn',
                                        record: record
                                    }
                                ]
                            }
                        }
                    },
                    {
                        xtype: 'componentcolumn',
                        dataIndex: 'condition',
                        text: i18n.getKey('condition'),
                        width: 250,
                        renderer: function (value, metadata, record, rowIndex, colIndex, store, gridView) {
                            var rowId = record.get('rowId');
                            return {
                                xtype: 'fieldcontainer',
                                layout: 'hbox',
                                items: [
                                    {
                                        xtype: 'conditionfieldv3',
                                        name: 'conditionDTO',
                                        itemId: rowId + '_' + colIndex,
                                        allowBlank: true,
                                        flex: 1,
                                        contentData: contextStore,
                                    },
                                    {
                                        xtype: 'sameupbtn',
                                        record: record
                                    }
                                ]
                            }
                        }
                    }
                ],
            }
        ];
        me.callParent();
    },
});
