/**
 * Created by nan on 2020/2/28.
 * 新建和编辑mappingOperator的窗口
 */
Ext.define('CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.view.EditMappingOperatorWin', {
    extend: 'Ext.window.Window',
    requires: [],
    modal: true,
    constrain: true,
    layout: 'fit',
    lastStepWin: null,//上一步的窗口
    createOrEdit: null,
    record: null,
    grid: null,
    mmtId: null,
    operatorClazz: null,
    data: null,
    border: false,
    isReadOnly: false,
    initComponent: function () {
        var me = this;
        //重新定义下转换模式，应为有一个字段会有string和object两种模式
        Ext.data.Types.OBJECT = {
            //设定模型中的object类型，该类型没值时默认为null
            convert: function (v, data) {
                if (typeof v === 'object') {
                    return v;
                } else if (Ext.isEmpty(v)) {

                } else {
                    return v;
                }
            },
            sortType: Ext.data.SortTypes.null,
            type: 'object'
        };
        me.title = (me.isReadOnly ? i18n.getKey('check') : i18n.getKey(me.createOrEdit)) + i18n.getKey('mappingOperator');
        me.items = [
            {
                xtype: 'form',
                itemId: 'form',
                defaults: {
                    padding: '10 25 5 25',
                    allowBlank: false,
                    width: 350,
                    readOnly: me.isReadOnly
                },
            }
        ];
        me.bbar = [
            {
                xtype: 'button',
                text: i18n.getKey('lastStep'),
                hidden: me.lastStepWin ? false : true,
                iconCls: 'icon_previous_step',//上一步
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    win.close();
                }
            },
            '->',
            {
                xtype: 'button',
                text: i18n.getKey('confirm'),
                iconCls: 'icon_agree',//下一步
                disabled: me.isReadOnly,
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    var form = win.items.items[0];
                    if (form.isValid()) {
                        var result = {};
                        form.items.items.forEach(function (item) {
                            if (item.disabled == false) {
                                if (item.xtype == 'gridfieldwithcrud') {
                                    result[item.getName()] = item.getSubmitValue();
                                } else {
                                    result[item.getName()] = item.getValue();
                                }
                            }
                        });
                        console.log(result);
                        if (win.createOrEdit == 'create') {
                            win.grid.store.add(result);
                        } else {
                            for (var i in result) {
                                win.record.set(i, result[i]);
                            }
                        }
                        if (win.lastStepWin) {
                            win.lastStepWin.close();
                        }
                        win.close();
                    }
                }
            }, {
                xtype: 'button',
                iconCls: 'icon_cancel',
                text: i18n.getKey('cancel'),
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    if (win.lastStepWin) {
                        win.lastStepWin.close();
                    }
                    win.close();
                }

            }]
        me.callParent();
    },
    listeners: {
        afterrender: function (win) {
            var me = this;
            me.addItems(me.data);
        }
    },
    /**
     *
     * @param data 初始化的数据
     */
    addItems: function (data) {
        var me = this;
        var form = me.getComponent('form');
        var needAddItems = [
            {
                xtype: 'combo',
                displayField: 'display',
                valueField: 'value',
                itemId: 'clazz',
                name: 'clazz',
                editable: false,
                fieldLabel: i18n.getKey('type'),
                matchFieldWidth: true,
                readOnly: true,
                value: data.clazz ? data.clazz : null,
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        'display', 'value'
                    ],
                    data: [
                        {
                            display: i18n.getKey('ThumbnailOperator'),
                            value: 'com.qpp.qris.prepss.domain.mapping.ThumbnailOperator'
                        },
                        {
                            display: i18n.getKey('ContentMappingOperator'),
                            value: 'com.qpp.qris.prepss.domain.mapping.ContentMappingOperator'
                        },
                        {
                            display: i18n.getKey('MBICloneMappingOperator'),
                            value: 'com.qpp.qris.prepss.domain.mapping.MBICloneMappingOperator'
                        },
                        {
                            display: i18n.getKey('ItemsMappingOperator'),
                            value: 'com.qpp.qris.prepss.domain.mapping.ItemsMappingOperator'
                        },
                        {
                            display: i18n.getKey('LiteralQtyDescMappingOperator'),
                            value: 'com.qpp.qris.prepss.domain.mapping.LiteralQtyDescMappingOperator'
                        },
                        {
                            display: i18n.getKey('RatioQtyDescMappingOperator'),
                            value: 'com.qpp.qris.prepss.domain.mapping.RatioQtyDescMappingOperator'
                        }/*,
                        {
                            display: ('BarCodeOperator'),
                            value: 'com.qpp.qris.prepss.domain.content.BarCodeSelector'
                        }*/
                    ]
                })
            },
            {
                name: 'description',
                itemId: 'description',
                value: data.description ? data.description : null,
                xtype: 'textfield',
                fieldLabel: i18n.getKey('description'),
            }
        ];
        var data = data ? data : {};
        var icon = {
            bomItem: path + 'partials/mmaterialprocess/mbom/icon/B.png',
            MaterialType: path + 'partials/mmaterialprocess/mbom/icon/M1.png',
            MaterialSpu: path + 'partials/mmaterialprocess/mbom/icon/M1.png',
            mbiCondition: path + 'partials/mmaterialprocess/mbom/icon/D.png',
            mbiNode: path + 'partials/mmaterialprocess/mbom/icon/D.png',
            mmCondition: path + 'partials/mmaterialprocess/mbom/icon/D.png',
            mmNode: path + 'partials/mmaterialprocess/mbom/icon/D.png'
        };
        var nodeType = {
            'com.qpp.qris.eds.domain.material.MMType': 'MaterialType',
            'com.qpp.qris.eds.domain.material.MMU': 'MaterialSpu',
            'com.qpp.qris.eds.domain.bomitem.UnassignedMBomItem': 'bomItem',//待定
            'com.qpp.qris.eds.domain.bomitem.OptionalMBomItem': 'bomItem',//可选
            'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem': 'bomItem',//完备
            'com.qpp.qris.eds.domain.bomitem.MultiBOMItem': 'bomItem',//多个
            'com.qpp.qris.eds.domain.bomitem.SingleBOMItem': 'bomItem',//单个
            'com.qpp.qris.eds.domain.decisionNode.MBICondition': 'mbiCondition',
            'com.qpp.qris.eds.domain.decisionNode.MBINode': 'mbiNode',
            'com.qpp.qris.eds.domain.decisionNode.MMNode': 'mmNode',
            'com.qpp.qris.eds.domain.decisionNode.MMCondition': 'mmCondition'
        };
        var completeTreeStore = Ext.create('CGP.mmaterialprocess.mbommapping.store.CompleteBom', {
            proxy: {
                type: 'treerest',
                url: mBomApiPath + 'api/eds/materials/' + me.mmtId + '/competedTree/children',
                headers: {
                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                },
                reader: {
                    type: 'json',
                    root: 'data'
                }
            },
            root: {
                _id: me.mmtId,
                name: 'nnn'
            }
        });
        completeTreeStore.on('load', function (store, node, records) {
            Ext.each(records, function (item) {
                if ('root' != item.data._id) {
                    item.setId(item.data.parentId + '-' + item.data._id);
                    item.set('id', item.data._id);
                    item.commit();
                }
                if (/BOMItem/i.test(item.get('clazz'))) {//处理展开只到BOMItem节点,i表示忽略大小写
                    item.set('leaf', true);
                }
            });
        });

        var mmtIdField = {
            name: 'mbiId',
            xtype: 'uxtreecombohaspagingv2',
            itemId: 'mbiId',
            editable: false,
            autoScroll: true,
            fieldLabel: i18n.getKey('produce') + i18n.getKey('BOMItem'),
            allowBlank: false,
            valueField: 'id',
            treeWidth: 450,
            displayField: 'displayName',
            multiselect: false,//卧槽，是小写的配置
            store: completeTreeStore,
            extraListeners: {
                beforeselect: function () {
                    if (/BOMItem/i.test(arguments[1].getData().clazz)) {//处理展开只到BOMItem节点,i表示ignore，忽略大小写
                        return true;
                    } else {
                        Ext.Msg.alert(i18n.getKey('prompt'), '只能选择BOMitem类型节点');
                        return false;
                    }
                },
                itemexpand: function (node) {
                    if (node.childNodes.length > 0) {//展开节点时，更改父节点图标样式
                    }
                    //更改当前节点下的所有子节点的图标
                    for (var i = 0, len = node.childNodes.length; i < len; i++) {
                        var curChild = node.childNodes[i];
                        var type = curChild.get('clazz');
                        curChild.set('icon', icon[nodeType[type]]);
                    }
                },
                beforeload: function (sto, operation, e) {
                    var currentNode = operation.node;
                    var clazz;
                    if (operation.node.raw) {
                        clazz = operation.node.raw.clazz;
                    }
                    var parentNode = operation.node.parentNode;
                    if (!operation.node.isRoot()) {
                        var idRealArray = currentNode.get('_id').split('-');
                        var path = idRealArray.slice(1).join('/');
                        sto.proxy.url = mBomApiPath + 'api/eds/materials/' + me.mmtId + '/competedTree/children?parentPath=' + path;
                        delete sto.proxy.extraParams;
                    }
                }
            },
            infoUrl: mBomApiPath + 'api/eds/materials/{recordId}',
            defaultColumnConfig: {
                xtype: 'treecolumn',
                text: i18n.getKey('name'),
                width: '100%',
                dataIndex: 'displayName',
                //locked: true,
                renderer: function (value, metadata, record) {
                    var id = record.get('_id').split('-').pop();
                    if (Ext.isEmpty(record.get('type')) && !record.isRoot()) {
                        var bomitemType = record.get('clazz').split('.').pop();
                        return record.get("displayName") + '(' + '<front style="color: green">' + i18n.getKey(bomitemType) + '</front>' + ')' + '<' + id + '>';
                    } else if (!Ext.isEmpty(record.get('type')) || record.isRoot()) {
                        return record.get("displayName") + '<' + id + '>';
                    }
                }
            }
        };
        if (me.createOrEdit == 'edit') {
            mmtIdField = {
                name: 'key',
                itemId: 'key',
                xtype: 'textfield',
                readOnly: true,
                fieldStyle: 'background-color:silver',
                value: data.mbiId ? data.mbiId : null,
                fieldLabel: i18n.getKey('produce') + i18n.getKey('BOMItem') + i18n.getKey('编号')
            }
        }
        if (data.clazz == 'com.qpp.qris.prepss.domain.mapping.ContentMappingOperator') {
            needAddItems = needAddItems.concat([
                {
                    name: 'key',
                    itemId: 'key',
                    xtype: 'textfield',
                    value: data.key ? data.key : null,
                    fieldLabel: i18n.getKey('key'),

                },
                {
                    name: 'value',
                    itemId: 'value',
                    value: data.value ? data.value : null,
                    xtype: 'valueexfield',
                    fieldLabel: i18n.getKey('value'),
                },
            ]);
        } else if (data.clazz == 'com.qpp.qris.prepss.domain.mapping.ThumbnailOperator') {
            needAddItems = needAddItems.concat([
                {
                    xtype: 'gridfieldwithcrud',
                    name: 'predicates',
                    itemId: 'predicates',
                    fieldLabel: i18n.getKey('predicates'),
                    width: 700,
                    height: 200,
                    minHeight: 100,
                    allowBlank: false,
                    gridConfig: {
                        renderTo: JSGetUUID(),
                        autoScroll: true,
                        minHeight: 100,
                        maxHeight: 200,
                        store: Ext.create('Ext.data.Store', {
                            autoSync: true,
                            fields: [
                                {
                                    name: 'clazz',
                                    type: 'string'
                                },
                                {name: 'condition', type: 'object'},
                                {name: 'thumbnail', type: 'object'}
                            ],
                            data: data.predicates ? data.predicates : []
                        }),
                        columns: [
                            {
                                text: i18n.getKey('condition'),
                                dataIndex: 'condition',
                                tdCls: 'vertical-middle',
                                flex: 1,
                                nullCanEdit: false,
                                canChangeValue: false,
                                xtype: 'valueexcomponentcolumn'
                            },
                            {
                                text: i18n.getKey('thumbnail'),
                                dataIndex: 'thumbnail',
                                tdCls: 'vertical-middle',
                                flex: 1,
                                xtype: 'componentcolumn',
                                renderer: function (value, mete, record, rowIndex, colIndex, store, gridView) {
                                    var dataIndex = this.headerCt.columnManager.columns[colIndex].dataIndex;
                                    if ((typeof value) == 'string') {
                                        return value;
                                    } else {
                                        var button = {
                                            xtype: 'button',
                                            text: i18n.getKey('查看valueEx'),
                                            value: value,
                                            cls: 'a-btn',
                                            tooltip: i18n.getKey('点击进行编辑'),
                                            itemId: 'diyConditionExpression',
                                            border: false,
                                            getValue: function () {
                                                var me = this;
                                                return me.value;
                                            },
                                            setValue: function (value) {
                                                var me = this;
                                                me.value = value;
                                            },
                                            handler: function (button) {
                                                var valueEx = Ext.create('CGP.common.valueExV3.GroupGridTab', {
                                                    itemId: 'diyConditionExpressionWindow',
                                                    listeners: {
                                                        'afterrender': function (view) {
                                                            if (!Ext.Object.isEmpty(button.value)) {//不为一个空对象
                                                                view.getGridPanel().setValue(button.value.constraints);
                                                                view.getFormPanel().setValue(button.value);
                                                            } else {
                                                                view.getGridPanel().setValue({});
                                                            }
                                                        }
                                                    }
                                                });
                                                var win = Ext.create('Ext.window.Window', {
                                                    modal: true,
                                                    constrain: true,
                                                    maximizable: true,
                                                    layout: 'fit',
                                                    width: '60%',
                                                    height: '70%',
                                                    title: me.winTitle || (i18n.getKey('check') + i18n.getKey(dataIndex)),
                                                    items: [valueEx]
                                                })
                                                win.show();
                                            }
                                        }
                                        return button;
                                    }
                                }
                            },
                            {
                                text: i18n.getKey('type'),
                                dataIndex: 'clazz',
                                tdCls: 'vertical-middle',
                                flex: 1,
                                renderer: function (value) {
                                    return value.split('.').pop();
                                }
                            }
                        ]
                    },
                    formItems: [
                        {
                            xtype: 'combo',
                            editable: false,
                            store: Ext.create('Ext.data.Store', {
                                fields: [
                                    'value',
                                    'display'
                                ],
                                data: [
                                    {
                                        value: 'com.qpp.qris.prepss.domain.content.ThumbnailPredicate',
                                        display: 'ThumbnailPredicate'
                                    }, {
                                        value: 'com.qpp.qris.prepss.domain.content.ThumbnailSelector',
                                        display: 'ThumbnailSelector'
                                    }
                                ]
                            }),
                            valueField: 'value',
                            displayField: 'display',
                            itemId: 'clazz',
                            name: 'clazz',
                            value: 'com.qpp.qris.prepss.domain.content.ThumbnailPredicate',
                            allowBlank: false,
                            fieldLabel: i18n.getKey('type'),
                            listeners: {
                                change: function (combo, newValue, oldValue) {
                                    var valueExThumbnail = combo.ownerCt.getComponent('valueExThumbnail');
                                    var stringThumbnail = combo.ownerCt.getComponent('stringThumbnail');
                                    var condition = combo.ownerCt.getComponent('condition');
                                    if (newValue == 'com.qpp.qris.prepss.domain.content.ThumbnailPredicate') {
                                        valueExThumbnail.hide();
                                        valueExThumbnail.setDisabled(true);
                                        condition.show();
                                        condition.setDisabled(false);
                                        stringThumbnail.show();
                                        stringThumbnail.setDisabled(false);
                                    } else {
                                        stringThumbnail.hide();
                                        stringThumbnail.setDisabled(true);
                                        condition.hide();
                                        condition.setDisabled(true);
                                        valueExThumbnail.show();
                                        valueExThumbnail.setDisabled(false);
                                    }
                                }
                            }
                        }, {
                            name: 'condition',
                            itemId: 'condition',
                            allowBlank: false,
                            xtype: 'valueexfield',
                            fieldLabel: i18n.getKey('condition'),
                            commonPartFieldConfig: {
                                uxTextareaContextData: true,
                                defaultValueConfig: {
                                    type: 'Boolean',
                                    typeSetReadOnly: true,
                                }
                            }
                        },
                        {
                            name: 'thumbnail',
                            itemId: 'valueExThumbnail',
                            hidden: true,
                            disabled: true,
                            allowBlank: false,
                            xtype: 'valueexfield',
                            fieldLabel: i18n.getKey('thumbnail'),
                            commonPartFieldConfig: {
                                uxTextareaContextData: true,
                                defaultValueConfig: {
                                    type: 'Array'/*,
                                    typeSetReadOnly: true,*/
                                }
                            }
                        },
                        {
                            name: 'thumbnail',
                            itemId: 'stringThumbnail',
                            xtype: 'fileuploadv2',
                            allowBlank: false,
                            height: 70,
                            valueUrlType:'part',
                            fieldLabel: i18n.getKey('thumbnail')
                        }
                    ],
                },
            ]);
        } else if (
            data.clazz == 'com.qpp.qris.prepss.domain.mapping.LiteralQtyDescMappingOperator' ||
            data.clazz == 'com.qpp.qris.prepss.domain.mapping.RatioQtyDescMappingOperator' ||
            data.clazz == 'BomMappingOperator'
        ) {
            if (data.clazz == 'BomMappingOperator') {
                data.clazz = 'com.qpp.qris.prepss.domain.mapping.LiteralQtyDescMappingOperator';
            }
            needAddItems = needAddItems.concat([
                {
                    xtype: 'combo',
                    displayField: 'display',
                    valueField: 'value',
                    itemId: 'clazz',
                    name: 'clazz',
                    editable: false,
                    fieldLabel: i18n.getKey('type'),
                    matchFieldWidth: true,
                    value: data.clazz ? data.clazz : null,
                    store: Ext.create('Ext.data.Store', {
                        fields: [
                            'display', 'value'
                        ],
                        data: [
                            {
                                display: i18n.getKey('LiteralQtyDescMappingOperator'),
                                value: 'com.qpp.qris.prepss.domain.mapping.LiteralQtyDescMappingOperator'
                            },
                            {
                                display: i18n.getKey('RatioQtyDescMappingOperator'),
                                value: 'com.qpp.qris.prepss.domain.mapping.RatioQtyDescMappingOperator'
                            }
                        ]
                    }),
                    listeners: {
                        change: function (combo, newValue, oldValue) {
                            var qty = combo.ownerCt.getComponent('qty');
                            var numerator = combo.ownerCt.getComponent('numerator');
                            var denominator = combo.ownerCt.getComponent('denominator');
                            if (newValue == 'com.qpp.qris.prepss.domain.mapping.LiteralQtyDescMappingOperator') {
                                qty.show();
                                qty.setDisabled(false);
                                numerator.hide();
                                numerator.setDisabled(true);
                                denominator.hide();
                                denominator.setDisabled(true);
                            } else {
                                qty.hide();
                                qty.setDisabled(true);
                                numerator.show();
                                numerator.setDisabled(false);
                                denominator.show();
                                denominator.setDisabled(false);
                            }
                        }
                    }
                },
                mmtIdField,
                {
                    name: 'condition',
                    itemId: 'condition',
                    value: data.condition ? data.condition : null,
                    xtype: 'valueexfield',
                    fieldLabel: i18n.getKey('condition'),
                    commonPartFieldConfig: {
                        uxTextareaContextData: true,
                        defaultValueConfig: {
                            type: 'Boolean',
                            typeSetReadOnly: true,
                        }
                    }
                },
                {
                    name: 'qty',
                    itemId: 'qty',
                    hidden: data.clazz != 'com.qpp.qris.prepss.domain.mapping.LiteralQtyDescMappingOperator',
                    disabled: data.clazz != 'com.qpp.qris.prepss.domain.mapping.LiteralQtyDescMappingOperator',
                    value: data.qty ? data.qty : null,
                    xtype: 'valueexfield',
                    fieldLabel: i18n.getKey('qty'),
                    commonPartFieldConfig: {
                        uxTextareaContextData: true,
                        defaultValueConfig: {
                            type: 'Number',
                            typeSetReadOnly: true,
                        }
                    }
                },
                {
                    name: 'numerator',
                    itemId: 'numerator',
                    hidden: data.clazz == 'com.qpp.qris.prepss.domain.mapping.LiteralQtyDescMappingOperator',
                    disabled: data.clazz == 'com.qpp.qris.prepss.domain.mapping.LiteralQtyDescMappingOperator',
                    value: data.numerator ? data.numerator : null,
                    xtype: 'valueexfield',
                    fieldLabel: i18n.getKey('numerator'),
                    commonPartFieldConfig: {
                        uxTextareaContextData: true,
                        defaultValueConfig: {
                            type: 'Number',
                            typeSetReadOnly: true,
                        }
                    }
                }, {
                    name: 'denominator',
                    itemId: 'denominator',
                    hidden: data.clazz == 'com.qpp.qris.prepss.domain.mapping.LiteralQtyDescMappingOperator',
                    disabled: data.clazz == 'com.qpp.qris.prepss.domain.mapping.LiteralQtyDescMappingOperator',
                    value: data.denominator ? data.denominator : null,
                    xtype: 'valueexfield',
                    fieldLabel: i18n.getKey('denominator'),
                    commonPartFieldConfig: {
                        uxTextareaContextData: true,
                        defaultValueConfig: {
                            type: 'Number',
                            typeSetReadOnly: true,
                        }
                    }
                }
            ]);
        } else if (data.clazz == 'com.qpp.qris.prepss.domain.mapping.RatioQtyDescMappingOperator') {
            needAddItems = needAddItems.concat([
                mmtIdField,


            ]);
        } else if (data.clazz == 'com.qpp.qris.prepss.domain.mapping.ItemsMappingOperator') {
            needAddItems = needAddItems.concat([
                {
                    name: 'itemContent',
                    itemId: 'itemContent',
                    allowBlank: true,
                    value: data.itemContent ? data.itemContent : null,
                    xtype: 'valueexfield',
                    fieldLabel: i18n.getKey('itemInfos')
                }, {
                    name: 'itemsCount',
                    itemId: 'itemsCount',
                    value: data.itemsCount ? data.itemsCount : null,
                    xtype: 'valueexfield',
                    fieldLabel: i18n.getKey('itemsCount'),
                    commonPartFieldConfig: {
                        uxTextareaContextData: true,
                        defaultValueConfig: {
                            type: 'Number',
                            typeSetReadOnly: true,
                        }
                    }
                }
            ]);
        } else if (data.clazz == 'com.qpp.qris.prepss.domain.content.BarCodeSelector') {
            needAddItems = needAddItems.concat([
                {
                    xtype: 'valueexfield',
                    name: 'isMatched',
                    itemId: 'isMatched',
                    value: data.isMatched ? data.isMatched : null,
                    fieldLabel: i18n.getKey('isMatched'),
                    commonPartFieldConfig: {
                        uxTextareaContextData: true,
                        defaultValueConfig: {
                            type: 'Boolean',
                            typeSetReadOnly: true
                        }
                    }
                },
                {
                    xtype: 'gridfieldwithcrud',
                    name: 'predicates',
                    itemId: 'predicates',
                    fieldLabel: i18n.getKey('predicates'),
                    width: 700,
                    height: 200,
                    minHeight: 100,
                    allowBlank: false,
                    gridConfig: {
                        renderTo: JSGetUUID(),
                        autoScroll: true,
                        minHeight: 100,
                        maxHeight: 200,
                        store: Ext.create('Ext.data.Store', {
                            autoSync: true,
                            fields: [
                                {
                                    name: 'clazz',
                                    type: 'string'
                                },
                                {name: 'condition', type: 'object'},
                                {name: 'barCode', type: 'object'}
                            ],
                            data: data.predicates ? data.predicates : []
                        }),
                        columns: [
                            {
                                text: i18n.getKey('condition'),
                                dataIndex: 'condition',
                                tdCls: 'vertical-middle',
                                flex: 1,
                                nullCanEdit: false,
                                canChangeValue: false,
                                xtype: 'valueexcomponentcolumn'
                            },
                            {
                                text: i18n.getKey('barCode'),
                                dataIndex: 'barCode',
                                tdCls: 'vertical-middle',
                                flex: 1,
                                xtype: 'componentcolumn',
                                renderer: function (value, mete, record, rowIndex, colIndex, store, gridView) {
                                    var dataIndex = this.headerCt.columnManager.columns[colIndex].dataIndex;
                                    if ((typeof value) == 'string') {
                                        return value;
                                    } else {
                                        var button = {
                                            xtype: 'button',
                                            text: i18n.getKey('查看valueEx'),
                                            value: value,
                                            cls: 'a-btn',
                                            tooltip: i18n.getKey('点击进行编辑'),
                                            itemId: 'diyConditionExpression',
                                            border: false,
                                            getValue: function () {
                                                var me = this;
                                                return me.value;
                                            },
                                            setValue: function (value) {
                                                var me = this;
                                                me.value = value;
                                            },
                                            handler: function (button) {
                                                var valueEx = Ext.create('CGP.common.valueExV3.GroupGridTab', {
                                                    itemId: 'diyConditionExpressionWindow',
                                                    listeners: {
                                                        'afterrender': function (view) {
                                                            if (!Ext.Object.isEmpty(button.value)) {//不为一个空对象
                                                                view.getGridPanel().setValue(button.value.constraints);
                                                                view.getFormPanel().setValue(button.value);
                                                            } else {
                                                                view.getGridPanel().setValue({});
                                                            }
                                                        }
                                                    }
                                                });
                                                var win = Ext.create('Ext.window.Window', {
                                                    modal: true,
                                                    constrain: true,
                                                    maximizable: true,
                                                    layout: 'fit',
                                                    width: '60%',
                                                    height: '70%',
                                                    title: me.winTitle || (i18n.getKey('check') + i18n.getKey(dataIndex)),
                                                    items: [valueEx]
                                                })
                                                win.show();
                                            }
                                        }
                                        return button;
                                    }
                                }
                            },
                            {
                                text: i18n.getKey('type'),
                                dataIndex: 'clazz',
                                tdCls: 'vertical-middle',
                                flex: 1,
                                renderer: function (value) {
                                    return value.split('.').pop();
                                }
                            }
                        ]
                    },
                    formItems: [
                        {
                            xtype: 'combo',
                            editable: false,
                            store: Ext.create('Ext.data.Store', {
                                fields: [
                                    'value',
                                    'display'
                                ],
                                data: [
                                    {
                                        value: 'com.qpp.qris.prepss.domain.content.BarCodePredicate',
                                        display: 'BarCodePredicate'
                                    }, {
                                        value: 'com.qpp.qris.prepss.domain.content.BarCodeSelector',
                                        display: 'BarCodeSelector'
                                    }
                                ]
                            }),
                            valueField: 'value',
                            displayField: 'display',
                            itemId: 'clazz',
                            name: 'clazz',
                            value: 'com.qpp.qris.prepss.domain.content.BarCodePredicate',
                            allowBlank: false,
                            fieldLabel: i18n.getKey('type'),
                            listeners: {
                                change: function (combo, newValue, oldValue) {
                                    var valueExBarCode = combo.ownerCt.getComponent('valueExBarCode');
                                    var stringBarCode = combo.ownerCt.getComponent('stringBarCode');
                                    var condition = combo.ownerCt.getComponent('condition');
                                    if (newValue == 'com.qpp.qris.prepss.domain.content.BarCodePredicate') {
                                        valueExBarCode.hide();
                                        valueExBarCode.setDisabled(true);
                                        condition.show();
                                        condition.setDisabled(false);
                                        stringBarCode.show();
                                        stringBarCode.setDisabled(false);
                                    } else {
                                        stringBarCode.hide();
                                        stringBarCode.setDisabled(true);
                                        condition.hide();
                                        condition.setDisabled(true);
                                        valueExBarCode.show();
                                        valueExBarCode.setDisabled(false);
                                    }
                                }
                            }
                        }, {
                            name: 'condition',
                            itemId: 'condition',
                            allowBlank: false,
                            xtype: 'valueexfield',
                            value: data.condition ? data.condition : null,
                            fieldLabel: i18n.getKey('condition'),
                            commonPartFieldConfig: {
                                uxTextareaContextData: true,
                                defaultValueConfig: {
                                    type: 'Boolean',
                                    typeSetReadOnly: true,
                                }
                            }
                        },
                        {
                            name: 'barCode',
                            itemId: 'valueExBarCode',
                            hidden: true,
                            disabled: true,
                            allowBlank: false,
                            xtype: 'valueexfield',
                            value: data.barCode ? data.barCode : null,
                            fieldLabel: i18n.getKey('barCode'),
                            commonPartFieldConfig: {
                                uxTextareaContextData: true,
                                defaultValueConfig: {
                                    type: 'Array'
                                }
                            }
                        }, {
                            name: 'barCode',
                            itemId: 'stringBarCode',
                            xtype: 'textfield',
                            value: data.barCode ? data.barCode : null,
                            allowBlank: false,
                            fieldLabel: i18n.getKey('barCode')
                        }
                    ]
                },
            ])
        } else if (data.clazz == 'com.qpp.qris.prepss.domain.mapping.MBICloneMappingOperator') {
            needAddItems = needAddItems.concat([
                mmtIdField,
                {
                    name: 'clonedCount',
                    itemId: 'clonedCount',
                    value: data.clonedCount ? data.clonedCount : null,
                    xtype: 'valueexfield',
                    fieldLabel: i18n.getKey('clonedCount'),
                    commonPartFieldConfig: {
                        uxTextareaContextData: true,
                        defaultValueConfig: {
                            type: 'Number',
                            typeSetReadOnly: true,
                        }
                    }
                }
            ]);
        }
        form.add(needAddItems);
    }
})
