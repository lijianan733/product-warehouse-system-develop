Ext.define("CGP.shipmentrequirement.view.OrderLineItemGrid", {
    extend: 'CGP.common.commoncomp.QueryGrid',


    minWidth: 300,
    height: 400,
    /**
     * @cfg {Object} filterDate
     * 实现过滤已存在的合作用户
     */
    filterDate: null,
    /**
     * @cfg {Ext.util.MixedCollection} collection
     * 記錄所有選中的產品ID集合，实现翻页记录
     */
    collection: new Ext.util.MixedCollection(),
    constructor: function (config) {
        var me = this;
        me.callParent(arguments);

    },

    initComponent: function () {
        var me = this;
        var user = Ext.JSON.decode(Ext.util.Cookies.get('user'));
        var userId = user.userId;
        me.store = Ext.create('CGP.orderlineitem.store.OrderLineItem');
        var mainRenderer = Ext.create('CGP.orderlineitem.renderer.MainRenderer');
        me.store.on('load', function (store, records, options) {

            var grid = Ext.getCmp('allOrderLineItem');

            Ext.Array.each(me.collection, function () {
                for (var i = 0; i < records.length; i++) {
                    var record = records[i];
                    if (me.collection.containsKey(record.get("id"))) {
                        grid.getSelectionModel().select(i, true, false);    //选中record，并且保持现有的选择，不触发选中事件
                    }
                }
            });
        });
        me.gridCfg = {
            store: me.store,
            id: 'allOrderLineItem',
            editAction: false,
            deleteAction: false,
            listeners: {
                //选中时加到collection集合中
                'select': function (checkModel, record) {
                    me.collection.add(record.get("id"), record.get('id'));
                },
                //取消选中时 从集合中去除
                'deselect': function (checkModel, record, index, eOpts) {
                    me.collection.remove(me.collection.get(record.get("id")));
                }


            },
            columns: [
                {
                    dataIndex: 'orderNumber',
                    width: 160,
                    text: i18n.getKey('orderNumber'),
                    renderer: function (value, metadata, record) {
                        var orderNumber = record.get('order').orderNumber;
                        return orderNumber;
                    }
                },
                {
                    text: i18n.getKey('id'),
                    dataIndex: 'id',
                    xtype: 'gridcolumn',
                    itemId: 'id',
                    sortable: true
                },
                {
                    dataIndex: 'productImageUrl',
                    text: i18n.getKey('image'),
                    xtype: 'componentcolumn',
                    width: 120,
                    renderer: function (value, metadata, record) {
                        return mainRenderer.rendererImage(value, metadata, record);
                    }
                },
                {
                    dataIndex: 'qty',
                    text: i18n.getKey('totalQty'),
                    width: 60
                },
                {
                    dataIndex: 'producingQty',
                    text: i18n.getKey('producing') + i18n.getKey('qty'),
                    width: 90
                },
                {
                    dataIndex: 'productSku',
                    minWidth: 180,
                    flex: 1,
                    text: i18n.getKey('product') + 'sku',
                    renderer: function (value, metadata, record) {
                        var productId = record.get('productInstance').productId;
                        return value + '(' + productId + ')';
                    }
                }
            ]

        };
        me.filterCfg = {
            height: 90,
            header: false,
            defaults: {
                width: 240
            },
            layout: {
                type: "table",
                columns: 2
            },
            items: [
                {
                    name: 'id',
                    xtype: 'numberfield',
                    fieldLabel: i18n.getKey('id'),
                    hideTrigger: true,
                    allowDecimals: false,
                    itemId: 'id'
                },
                {
                    name: 'order.orderNumber',
                    enforceMaxLength: true,
                    maxLength: 12,
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('orderNumber'),
                    itemId: 'orderNumber'
                },
                {
                    name: 'order.isTest',
                    xtype: 'combobox',
                    editable: false,
                    hidden: true,
                    fieldLabel: i18n.getKey('isTest'),
                    itemId: 'isTest',
                    store: new Ext.data.Store({
                        fields: ['name', {
                            name: 'value',
                            type: 'boolean'
                        }],
                        data: [
                            {
                                value: true,
                                name: '是'
                            },
                            {
                                value: false,
                                name: '否'
                            }
                        ]
                    }),
                    displayField: 'name',
                    value: !JSWebsiteIsStage() || JSGetQueryString('isTest') == 'true',
                    valueField: 'value'
                }
            ]
        };
        me.callParent(arguments);
    }
});
