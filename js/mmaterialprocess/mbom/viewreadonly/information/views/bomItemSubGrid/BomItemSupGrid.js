Ext.define("CGP.mmaterialprocess.mbom.viewreadonly.information.views.bomItemSubGrid.BomItemSupGrid", {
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
                        //disabled: !me.data.isLeaf,
                        /*isDisabled: function () {
                            var isLeaf = arguments[0].ownerCt.data.isLeaf == true || arguments[0].ownerCt.data.isLeaf == 'true';//这是传进来的data配置
                            var parentId = arguments[0].ownerCt.data.parentId == 'root' || arguments[0].ownerCt.data.parentId == null;
                            var isHide = isLeaf && parentId;
                            return !isHide;
                        },*/
                        handler: function (view, rowIndex, colIndex, a, b, record) {
                            var store = me.store;
                            var editOrNew = 'modify';
                            var bomItemType = record.get('clazz');
                            var materialScopeType = Ext.isEmpty(record.get('materialScope')) ? '' : record.get('materialScope').clazz;
                            var controller = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.controller.Controller');
                            controller.editBomItem(store, record, editOrNew, me.data, bomItemType, null, materialScopeType);
                        }
                    },
/*,
                    {
                        iconCls: 'icon_config icon_margin',
                        itemId: 'actionconfig',
                        tooltip: i18n.getKey('deployFixed'),
                        isDisabled: function () {
                            var isLeaf = arguments[0].ownerCt.data.leaf == true || arguments[0].ownerCt.data.leaf == 'true';
                            var isHide = isLeaf && arguments[4].get('clazz') != 'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem';
                            return !isHide;
                        },
                        handler: function (view, rowIndex, colIndex, a, b, record) {
                            var materialType = me.data.type;
                            var store = view.store;
                            var bomitemType = record.get('clazz').split('.').pop();
                            if (bomitemType == 'OptionalMBomItem' || bomitemType == 'ReplacableMBomItem') {
                                controller.deployFixed(store, record, rowIndex, materialType);
                            } else if (bomitemType  == 'UnassignedMBOMItem') {
                                controller.createFixed(store, record, rowIndex, materialType);
                            }
                        }
                    }*/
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

                    /*
                                        if((Ext.isEmpty(value) || value == 0) && !Ext.isEmpty(quantityDesc)){
                                            var id = JSGetUUID();
                                            return {
                                                //displayfield无click事件，故无法直接添加监听
                                                xtype: 'displayfield',
                                                fieldLabel: i18n.getKey('quantityDesc'),
                                                value: '<a href="#" id=' + id + '>' + '查看' + '</a>',
                                                listeners: {
                                                    render: function (display) {
                                                        var clickElement = document.getElementById(id);
                                                        if (!Ext.isEmpty(clickElement)) {
                                                            clickElement.addEventListener('click', function () {
                                                                var valueString = JSON.stringify(quantityDesc,null,"\t");
                                                                var win = Ext.create("Ext.window.Window", {
                                                                    id: "quantityDesc",
                                                                    modal: true,
                                                                    layout: 'fit',
                                                                    title: i18n.getKey('quantityDesc'),
                                                                    items: [
                                                                        {
                                                                            xtype: 'textarea',
                                                                            fieldLabel: false,
                                                                            width: 800,
                                                                            height: 500,
                                                                            value: valueString
                                                                        }
                                                                    ]
                                                                });
                                                                win.show();
                                                            }, false);
                                                        }
                                                    }
                                                }
                                            };
                                        }else{
                                            if(value != 0){
                                                return value;
                                            }else{
                                                return '';
                                            }
                                        }
                    */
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
