Ext.define("CGP.mmaterialprocess.mbom.view.information.views.bomItemSubGrid.BomItemSupGrid", {
    extend: "Ext.grid.Panel",
    defaults: {
        width: 150
    },
    store: Ext.create("CGP.mmaterialprocess.mbom.store.BomItem", {
        data: []
    }),
    bodyStyle: 'border-color:silver;',
    header: {
        style: 'background-color:white;',
        color: 'black',
        border: '0 0 0 0'
    },
    viewConfig: {
        enableTextSelection: true
    },

    constructor: function (config) {
        var me = this;
        me.columns = [
            {
                xtype: 'actioncolumn',
                itemId: 'actioncolumn',
                sortable: false,
                resizable: false,
                width: 70,
                tdCls: 'vertical-middle',
                menuDisabled: true,
                items: [
                    {
                        iconCls: 'icon_edit icon_margin',
                        tooltip: i18n.getKey('update'),
                        handler: function (view, rowIndex, colIndex, a, b, record) {
                            var store = me.store;
                            var editOrNew = 'modify';
                            var bomItemType = record.get('clazz');
                            var materialScopeType = Ext.isEmpty(record.get('materialScope')) ? '' : record.get('materialScope').clazz;
/*
                            var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
*/
                            window.controller.editBomItem(store, record, editOrNew, me.data, bomItemType, null, materialScopeType);
                        }
                    },
                    {
                        iconCls: 'icon_remove icon_margin',
                        itemId: 'actiondelete',
                        tooltip: i18n.getKey('remove'),
                        handler: function (view, rowIndex, colIndex, a, b, record) {
                            var store = view.store;
                            var supStoreRecord = '';
                            var supStore = Ext.data.StoreManager.getByKey('BomItem');
                            for (var i = 0; i < supStore.getCount(); i++) {
                                supStoreRecord = supStore.getAt(i);
                                if (supStoreRecord.get('_id') == record.get('_id')) {
                                    break;
                                }
                            }
                            Ext.Msg.confirm('提示', '确定删除？', callback);

                            function callback(id) {
                                if (id === 'yes') {
                                    store.removeAt(rowIndex);
                                    supStore.remove(supStoreRecord);
                                    me.setVisible(me.store.getCount());
                                }
                            }
                        }
                    }
                ]
            },
            {
                dataIndex: '_id',
                text: i18n.getKey('id'),
                width: 100,
                tdCls: 'vertical-middle',
                itemId: '_id'
            },
            {
                dataIndex: 'name',
                text: i18n.getKey('name'),
                width: 120,
                tdCls: 'vertical-middle',
                itemId: 'name',
                renderer: function (value, metadata) {
                    metadata.tdAttr = 'data-qtip="' + value + '"';
                    return value;
                }
            },
            {
                dataIndex: 'qty',
                text: i18n.getKey('quantity'),
                itemId: 'quantity',
                width: 200,
                xtype: 'componentcolumn',
                tdCls: 'vertical-middle',
                renderer: function (value, metadata, record) {
                    //var returnStr = null;
                    var quantityDesc = record.get('quantityDesc')
                    if (Ext.isEmpty(quantityDesc) || Ext.Object.isEmpty(quantityDesc)) {
                        return null;
                    } else {
                        var clazz = quantityDesc.clazz;
                        var returnStr = clazz.split('.').pop();
                        if (clazz == 'com.qpp.qris.eds.domain.quantity.LiteralQuantityDesc') {
                            returnStr += ' : ' + quantityDesc.quantity;
                        } else if (clazz == 'com.qpp.qris.eds.domain.quantity.RatioQuantityDesc') {
                            returnStr += ' : ' + quantityDesc.numerator + '/' + quantityDesc.denominator;
                        }
                        return returnStr;
                    }
                }
            },
            {
                dataIndex: 'type',
                text: i18n.getKey('type'),
                width: 150,
                tdCls: 'vertical-middle',
                itemId: 'clazz',
                renderer: function (v, record) {
                    return i18n.getKey(v);
                }
            },
            {
                dataIndex: 'isPrimary',
                text: i18n.getKey('isPrimary'),
                width: 150,
                tdCls: 'vertical-middle',
                itemId: 'clazz'
            },
            {
                dataIndex: 'constraints',
                text: i18n.getKey('constraints'),
                width: 270,
                xtype: 'arraycolumn',
                sortable: false,
                lineNumber: 1,
                tdCls: 'vertical-middle',
                itemId: 'constraints',
                renderer: function (v, record) {
                    if (!Ext.isEmpty(v)) {
                        var clazzSplit = v['clazz'].split('.');
                        var clazz = clazzSplit.pop();
                        if (clazz == 'FixedQuantityConstraint') {
                            return i18n.getKey(clazz) + ':' + '{' + i18n.getKey('quantity') + '：' + v['quantity'] + '}'
                        } else if (clazz == 'RangeQuantityConstraint') {
                            return i18n.getKey(clazz) + ':' + '{' + i18n.getKey('predefineQuantity') + '：' + v['predefineQuantity'] + '&nbsp' +
                                i18n.getKey('step') + '：' + v['step'] + '}'
                        } else if (clazz == 'CalculatedQuantityConstraint') {
                            return i18n.getKey(clazz) + ':' + '{' + i18n.getKey('expression') + '：' + v['expression'] + '}'
                        } else if (clazz == 'FillQuantityConstraint') {
                            return i18n.getKey(clazz) + ':' + '{' + i18n.getKey('total') + '：' + v['total'] + '}'
                        } else if (clazz == 'InsertRatioConstraint') {
                            return i18n.getKey(clazz) + ':' + '{' + i18n.getKey('numerator') + '：' + v['numerator'] + '&nbsp' +
                                i18n.getKey('denominator') + '：' + v['denominator'] + '}'
                        }
                    }
                }
            }
        ]
        me.callParent(arguments)
    },
    initComponent: function () {
        var me = this;
        me.callParent(arguments);
        var store = me.getStore();
        store.on('datachanged', function (thisStore) {
            var count = thisStore.getCount();
            me.setVisible(count);
        })
    }

})
