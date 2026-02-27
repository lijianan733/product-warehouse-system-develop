/**
 * Created by nan on 2019/4/20.
 * 一个可以拖拽记录改变顺序的grid
 * 允许为空
 */
Ext.define('CGP.mmaterialprocess.mbommapping.view.MappingGrid', {
    extend: 'Ext.grid.Panel',
    requires: ['CGP.mmaterialprocess.mbommapping.view.EditMappingOperatorValueWindow'],
    viewConfig: {
        markDirty: false,
        plugins: [
            Ext.create('Ext.grid.plugin.DragDrop', {})
        ],
        listeners: {
            //拖拽后刷新序号
            'drop': function () {
                this.refresh();
            }
        },
        stripeRows: true,
        enableTextSelection: true
    },
    selType: 'checkboxmodel',
    itemId: 'mappingGrid',
    title: i18n.getKey('mapping'),
    //校验，当前允许没有记录
    isValid: function () {
        return true;
    },
    getValues: function () {
        var me = this;
        if (me.store.getCount() > 0) {
            var result = [];
            for (var i = 0; i < me.store.getCount(); i++) {
                var item = me.store.getAt(i).getData();
                item.order = i;
                result.push(item);
            }
            return {
                mappings: result
            };
        } else {
            return {};
        }
    },
    setValue: function (data) {
        var me = this;
        if (data && data['mappings']) {
            me.store.loadData(data['mappings']);
        }
    },
    tbar: [
        {
            text: i18n.getKey('add'),
            iconCls: 'icon_add',
            width: 80,
            handler: function (btn) {
                var grid = btn.ownerCt.ownerCt;
                var win = Ext.create('CGP.mmaterialprocess.mbommapping.view.SelectMappingOperatorTypeWindow', {
                    grid: grid
                });
                win.show();
            }
        },
        {
            text: i18n.getKey('delete'),
            iconCls: 'icon_delete',
            width: 80,
            handler: function (btn) {
                var grid = btn.ownerCt.ownerCt;
                var selectRecords = grid.getSelectionModel().getSelection();
                if (selectRecords.length == 0) {
                    return;
                }
                Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function callback(id) {
                    if (id === 'yes') {
                        grid.store.remove(selectRecords);
                    }
                });
            }
        },
        {//只有SingleBOMItem才能自动生成
            text: i18n.getKey('批量新建数量映射'),
            iconCls: 'icon_batch',
            handler: function (btn) {
                var grid = btn.ownerCt.ownerCt;
                grid.setLoading(true);
                var baseForm = grid.ownerCt.getComponent('baseInfoForm');
                //遍历grid中所有数据,生成需要自动生产的mbi数组
                var controller = Ext.create('CGP.mmaterialprocess.mbommapping.controller.Controller');
                var mmtId = baseForm.getComponent('mmtId').selectedRecords[0].getId();
                var bomItems = controller.getMBomItems(mmtId);
                var excludeIds = [];//已经配置了数量配置的bomItem
                grid.store.data.each(function (item) {
                    var clazz = item.get('clazz');
                    if (clazz == 'com.qpp.qris.eds.domain.mapping.LiteralQtyDescMappingOperator' ||
                        clazz == 'com.qpp.qris.eds.domain.mapping.RatioQtyDescMappingOperator') {
                        excludeIds.push(item.get('mbiId'));
                    }
                });
                var newArr = bomItems.filter(function (item) {
                    if (item.clazz == 'com.qpp.qris.eds.domain.bomitem.SingleBOMItem') {
                        return !Ext.Array.contains(excludeIds, item._id);
                    } else {
                        return false;
                    }
                });
                if (newArr.length > 0) {
                    newArr.forEach(function (item) {
                        grid.store.add({
                            clazz: "com.qpp.qris.eds.domain.mapping.LiteralQtyDescMappingOperator",
                            description: item.name,
                            mbiId: item._id,
                            order: grid.store.proxy.data.length,
                            qty: {
                                clazz: "com.qpp.cgp.value.ConstantValue",
                                constraints: [],
                                multilingualKey: "com.qpp.cgp.value.ConstantValue",
                                type: "Number",
                                value: "1"
                            }
                        });
                    });
                } else {
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('无可自动批量添加数据'));
                }
                grid.setLoading(false);
            }
        }
    ],
    columns: [
        {
            xtype: 'actioncolumn',
            width: 50,
            tdCls: 'vertical-middle',
            items: [
                {
                    iconCls: 'icon_edit icon_margin',
                    tooltip: 'Edit',
                    handler: function (gridView, rowIndex, colIndex, a, b, record) {
                        var win = Ext.create('CGP.mmaterialprocess.mbommapping.view.EditMappingOperatorValueWindow', {
                            mappingType: record.get('clazz'),
                            record: record,
                            grid: gridView.ownerCt
                        });
                        win.show();
                    }
                },
                {
                    iconCls: 'icon_remove icon_margin',
                    tooltip: 'Delete',
                    handler: function (view, rowIndex, colIndex, a, b, record) {
                        var store = view.getStore();
                        Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function callback(id) {
                                if (id === 'yes') {
                                    store.remove(record);
                                }
                            }
                        )
                    }
                }
            ]
        },
        {
            sortable: true,
            tdCls: 'vertical-middle',
            dataIndex: 'order',
            text: i18n.getKey('seqNo'),
            width: 70,
            align: 'center',
            renderer: function (value, cellmeta, record, rowIndex, columnIndex, store) {
                //修改行号，刷新页面
                if (store.lastOptions.params != null) {
                    var pageindex = store.lastOptions.params.start;
                    //record.set('order', pageindex + rowIndex + 1);
                    return pageindex + rowIndex + 1;
                } else {
                    // record.set('order', rowIndex + 1);
                    return rowIndex + 1;
                }
            }
        },
        {
            dataIndex: 'clazz',
            text: i18n.getKey('type'),
            tdCls: 'vertical-middle',
            width: 250,
            renderer: function (value, cellmeta, record, rowIndex, columnIndex, store) {
                var obj = {
                    'com.qpp.qris.eds.domain.mapping.AttrMappingOperator': '属性映射',
                    'com.qpp.qris.eds.domain.mapping.ScopeMappingOperator': 'BOMItem可选物料过滤映射',
                    'com.qpp.qris.eds.domain.mapping.MBICloneMappingOperator': 'BOMItem克隆数量映射',
                    'com.qpp.qris.eds.domain.mapping.LiteralQtyDescMappingOperator': 'BOMItem数量映射',
                    'com.qpp.qris.eds.domain.mapping.RatioQtyDescMappingOperator': 'BOMItem数量映射（比例）',
                    'com.qpp.qris.eds.domain.mapping.DescriptionMappingOperator': '物料描述模板映射'
                }
                return obj[value];

            }
        },
        {
            dataIndex: 'description',
            text: i18n.getKey('description'),
            tdCls: 'vertical-middle',
            width: 350
        },
        {
            text: i18n.getKey('baseInfo'),
            flex: 1,
            minWidth: 250,
            dataIndex: 'clazz',
            xtype: 'componentcolumn',
            renderer: function (value, metaData, record) {
                var me = this;
                var result = [];
                var buildStr = function (valueEx) {
                    var str = '';
                    if (valueEx.clazz == 'com.qpp.cgp.value.ConstantValue') {
                        str = valueEx.value;
                    } else if (valueEx.clazz == 'com.qpp.cgp.value.ExpressionValueEx') {
                        str = '<a onclick="checkExpression(this)" href="#" ' +
                            'diyData="' + encodeURI(valueEx.expression.expression) + '" >表达式</a>';
                    } else if (valueEx.clazz == 'com.qpp.cgp.value.JsonPathValue') {
                        str = valueEx.path;
                    }
                    return str;
                }
                var mbiId = record.get('mbiId');
                if (mbiId) {
                    result.push({
                        title: '生产BomItemId',
                        value: mbiId
                    })
                }
                //固定数量
                if (value == 'com.qpp.qris.eds.domain.mapping.LiteralQtyDescMappingOperator') {
                    var qty = record.get('qty');
                    var qtyStr = buildStr(qty);
                    result.push({
                        title: '数量',
                        value: qtyStr
                    })
                }
                //比例数量
                else if (value == 'com.qpp.qris.eds.domain.mapping.RatioQtyDescMappingOperator') {
                    //数量映射
                    var numerator = record.get('numerator');//分子
                    var denominator = record.get('denominator');//分母
                    //数量映射
                    result.push({
                        title: '分子',
                        value: buildStr(numerator)
                    });
                    result.push({
                        title: '分母',
                        value: buildStr(denominator)
                    });
                }
                //MBi克隆数量
                else if (value == 'com.qpp.qris.eds.domain.mapping.MBICloneMappingOperator') {
                    var clonedCount = record.get('clonedCount');
                    result.push({
                        title: '克隆数量',
                        value: buildStr(clonedCount)
                    });
                }
                //属性映射
                else if (value == 'com.qpp.qris.eds.domain.mapping.AttrMappingOperator') {
                    var attrValue = record.get('value');
                    var attrPath = record.get('attrPath');
                    result.push({
                        title: i18n.getKey('attribute') + i18n.getKey('path'),
                        value: attrPath
                    });
                    result.push({
                        title: i18n.getKey('value'),
                        value: buildStr(attrValue)
                    });
                }
                return JSCreateHTMLTable(result);
            }
        },
    ],
    initComponent: function () {
        var me = this;
        window.checkExpression = function (a) {
            
            Ext.Msg.show({
                title: i18n.getKey('expression'),
                msg: decodeURI(a.getAttribute('diydata')),
                width: 500,
                minHeight: 350,
            })
        };
        me.store = Ext.create('Ext.data.Store', {
            autoSync: true,
            idProperty: 'order',
            /*
                        groupField: 'clazz',
            */
            fields: [
                {name: 'order', type: 'number'},
                {name: 'clazz', type: 'string'},
                {
                    name: 'mbiId',
                    type: 'string',
                    useNull: true
                },
                {
                    name: 'qty',
                    type: 'object',
                    useNull: true
                },
                {
                    name: 'denominator',
                    type: 'object',
                    useNull: true
                },
                {
                    name: 'attrPath',
                    type: 'string',
                    useNull: true
                },
                {
                    name: 'value',
                    type: 'object',
                    useNull: true
                },
                {
                    name: 'numerator',
                    type: 'object',
                    useNull: true
                },
                {
                    name: 'description',
                    type: 'string',
                    useNull: true
                }, {
                    name: 'clonedCount',
                    type: 'object',
                    useNull: true
                }, {
                    name: 'mmPredicates',
                    type: 'object',
                    useNull: true
                },
                {
                    name: 'template',
                    type: 'string',
                },
                {
                    name: 'mmuVariables',
                    type: 'array',
                },
                {
                    name: 'condition',
                    type: 'object',
                }
            ],
            proxy: {
                type: 'memory'
            },
            data: []
        })
        me.callParent();
    }
})
