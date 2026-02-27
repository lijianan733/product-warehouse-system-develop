/**
 * Created by nan on 2020/3/12.
 */
Ext.Loader.syncRequire(['CGP.mmaterialprocess.umu.model.UCompleteBomItem'])
Ext.define('CGP.mmaterialprocess.umu.view.BomItemGrid', {
    extend: 'Ext.ux.grid.GridWithCRUD',
    itemId: 'bomItemGrid',
    value: null,//初始的数据集
    setValue: function (data) {
        var me = this;
        console.log(data.childItems)
        me.store.loadData(data.childItems || []);
    },
    initComponent: function () {
        var me = this;
        var UMUStore = Ext.create('CGP.mmaterialprocess.umu.store.UMUStore');
        var roundingPointTypeStore = Ext.create('CGP.mmaterialprocess.roundingpointtype.store.RoundingPointTypeStore', {});
        me.store = Ext.create('Ext.data.Store', {
            proxy: {
                type: 'memory'
            },
            model: 'CGP.mmaterialprocess.umu.model.UCompleteBomItem',
            data: me.value || []
        });
        me.columns = [
            {
                text: i18n.getKey('id'),
                dataIndex: '_id',
                width: 100,
                tdCls: 'vertical-middle',
                itemId: 'id'
            },
            {
                tdCls: 'vertical-middle',
                text: i18n.getKey('UMU') + i18n.getKey('material'),
                dataIndex: 'mm',
                itemId: 100,
                xtype: 'componentcolumn',
                renderer: function (value, metadata, record) {
                    console.log(value)
                    metadata.tdAttr = 'data-qtip="查看umu"';
                    return {
                        xtype: 'displayfield',
                        value: '<a href="#")>' + (value.idReference || value._id) + '</a>',
                        listeners: {
                            render: function (display) {
                                var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                var ela = Ext.fly(a); //获取到a元素的element封装对象
                                ela.on("click", function () {
                                    JSOpen({
                                        id: 'umupage' + JSGetUUID(),
                                        url: path + "partials/mmaterialprocess/umu/main.html?_id=" + (value.idReference || value._id),
                                        title: i18n.getKey('check') + i18n.getKey('UMU'),
                                        refresh: true
                                    });
                                });
                            }
                        }
                    };
                }
            },
            {
                text: i18n.getKey('原BomItemId'),
                dataIndex: 'mbiId',
                width: 150,
                tdCls: 'vertical-middle',
                itemId: 'mbiId'
            },
            {
                dataIndex: 'quantityDesc',
                text: i18n.getKey('quantity'),
                itemId: 'quantityDesc',
                width: 200,
                tdCls: 'vertical-middle',
                xtype: 'componentcolumn',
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
                text: i18n.getKey('qty'),
                dataIndex: 'qty',
                itemId: 'qty',
                tdCls: 'vertical-middle',
            },
            {
                text: i18n.getKey('isPrimary'),
                dataIndex: 'isPrimary',
                itemId: 'isPrimary',
                tdCls: 'vertical-middle',
            },
            {
                text: i18n.getKey('clonedIndex'),
                dataIndex: 'clonedIndex',
                itemId: 'clonedIndex',
                tdCls: 'vertical-middle',
            },
            {
                text: i18n.getKey('roundingPointType'),
                dataIndex: 'roundPointTypes',
                itemId: 'roundPointTypes',
                tdCls: 'vertical-middle',
                flex: 1,
                xtype: 'componentcolumn',
                renderer: function (value, metadata, record) {
                    console.log(value)
                    if (value) {
                        metadata.tdAttr = 'data-qtip="查看' + i18n.getKey('roundingPointType') + '"';
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#")>' + i18n.getKey('check') + i18n.getKey('roundingPointType') + '</a>',
                            listeners: {
                                render: function (display) {
                                    var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                    var ela = Ext.fly(a); //获取到a元素的element封装对象
                                    ela.on("click", function () {
                                        var win = Ext.create('Ext.window.Window', {
                                            modal: true,
                                            layout: 'fit',
                                            constrain: true,
                                            title: i18n.getKey('roundingPointType'),
                                            items: [{
                                                xtype: 'grid',
                                                autoScroll: true,
                                                width: 600,
                                                height: 300,
                                                store: Ext.create('Ext.data.Store', {
                                                    fields: [
                                                        '_id',
                                                        'name',
                                                        'description',
                                                        'clazz'
                                                    ],
                                                    data: value
                                                }),
                                                columns: [
                                                    {
                                                        text: i18n.getKey('id'),
                                                        dataIndex: '_id',
                                                        itemId: 'id',
                                                        sortable: true
                                                    }, {
                                                        text: i18n.getKey('name'),
                                                        dataIndex: 'name',
                                                        itemId: 'name',
                                                        width: 150,
                                                        sortable: true
                                                    }, {
                                                        text: i18n.getKey('description'),
                                                        dataIndex: 'description',
                                                        itemId: 'description',
                                                        width: 200,
                                                        sortable: true
                                                    }, {
                                                        text: i18n.getKey('type'),
                                                        dataIndex: 'clazz',
                                                        itemId: 'clazz',
                                                        flex: 1,
                                                        sortable: true,
                                                        renderer: function (value, mateData, record) {
                                                            return value.split('.').pop();
                                                        }
                                                    }
                                                ]
                                            }]
                                        });
                                        win.show();
                                    });
                                }
                            }
                        };
                    } else {
                        return null;
                    }
                }
            }
        ];
        me.winConfig = {
            formConfig: {
                saveHandler: function (btn) {
                    var form = btn.ownerCt.ownerCt;
                    var win = form.ownerCt;
                    if (form.isValid()) {
                        var data = {};
                        form.items.items.forEach(function (item) {
                            if (item.disabled == false) {
                                if (item.getName() == 'mm') {
                                    data[item.getName()] = item.getArrayValue();
                                } else if (item.getName() == 'roundPointTypes') {
                                    data[item.getName()] = item.getArrayValue();
                                } else {
                                    data[item.getName()] = item.getValue();
                                }
                            }
                        });
                        if (win.createOrEdit == 'create') {
                            win.outGrid.store.add(data);
                        } else {
                            for (var i in data) {
                                win.record.set(i, data[i]);
                            }
                        }
                        win.close();
                    }
                },
                items: [
                    {
                        name: 'mm',
                        itemId: 'UMU',
                        xtype: 'gridcombo',
                        fieldLabel: i18n.getKey('UMU') + i18n.getKey('material'),
                        displayField: 'name',
                        valueField: '_id',
                        store: UMUStore,
                        multiSelect: false,
                        editable: false,
                        haveReset: true,
                        matchFieldWidth: false,
                        gridCfg: {
                            store: UMUStore,
                            height: 280,
                            width: 550,
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    width: 40
                                },
                                {
                                    text: i18n.getKey('id'),
                                    width: 80,
                                    tdCls: 'vertical-middle',
                                    dataIndex: '_id'
                                },
                                {
                                    text: i18n.getKey('name'),
                                    flex: 1,
                                    tdCls: 'vertical-middle',
                                    dataIndex: 'name'
                                }
                            ],
                            bbar: Ext.create('Ext.PagingToolbar', {
                                store: UMUStore,
                                //displayInfo : true,  是否显示，分页信息
                                //displayMsg : 'Displaying {0} - {1} of {2}', //显示的分页信息
                                emptyMsg: i18n.getKey('noData')
                            })
                        }
                    },
                    {
                        name: 'qty',
                        xtype: 'numberfield',
                        itemId: 'qty',
                        minValue: 0,
                        fieldLabel: i18n.getKey('qty')
                    },
                    {
                        xtype: 'uxfieldcontainer',
                        fieldLabel: i18n.getKey('quantity') + '(QuantityDesc)',
                        itemId: 'quantityDesc',
                        name: 'quantityDesc',
                        allowBlank: true,
                        defaults: {
                            labelWidth: 80,
                            margin: '5 0 5 50',
                            width: 300,
                            allowBlank: true,
                            hideTrigger: true,
                            disabled: true,
                            hidden: true
                        },
                        items: [
                            {
                                xtype: 'combo',
                                editable: false,
                                disabled: false,
                                hidden: false,
                                name: 'clazz',
                                hideTrigger: false,
                                itemId: 'clazz',
                                fieldLabel: i18n.getKey('type'),
                                store: Ext.create('Ext.data.Store', {
                                    fields: ['name', 'value'],
                                    data: [
                                        {
                                            name: 'FillQuantityDesc',
                                            value: 'com.qpp.qris.eds.domain.quantity.FillQuantityDesc'
                                        },
                                        {
                                            name: 'LiteralQuantityDesc',
                                            value: 'com.qpp.qris.eds.domain.quantity.LiteralQuantityDesc'
                                        },
                                        {
                                            name: 'RatioQuantityDesc',
                                            value: 'com.qpp.qris.eds.domain.quantity.RatioQuantityDesc'
                                        }, {
                                            name: 'NeglectedQuantityDesc',
                                            value: 'com.qpp.qris.eds.domain.quantity.NeglectedQuantityDesc'
                                        }
                                    ]
                                }),
                                displayField: 'name',
                                valueField: 'value',
                                queryMode: 'local',
                                listeners: {
                                    change: function (field, newValue, oldValue) {
                                        var container = field.ownerCt;
                                        var numerator = container.getComponent('numerator');
                                        var denominator = container.getComponent('denominator');
                                        var quantity = container.getComponent('quantity');
                                        if (newValue == 'com.qpp.qris.eds.domain.quantity.RatioQuantityDesc') {
                                            numerator.show();
                                            numerator.setDisabled(false);
                                            denominator.show();
                                            denominator.setDisabled(false);
                                            quantity.setDisabled(true);
                                            quantity.hide();
                                        } else if (newValue == 'com.qpp.qris.eds.domain.quantity.LiteralQuantityDesc') {
                                            numerator.hide();
                                            numerator.setDisabled(true);
                                            denominator.hide();
                                            denominator.setDisabled(true);
                                            quantity.setDisabled(false);
                                            quantity.show();
                                        } else {
                                            numerator.hide();
                                            numerator.setDisabled(true);
                                            denominator.hide();
                                            denominator.setDisabled(true);
                                            quantity.setDisabled(true);
                                            quantity.hide();
                                        }
                                    }
                                }
                            },
                            {
                                xtype: 'numberfield',
                                itemId: 'numerator',
                                name: 'numerator',
                                fieldLabel: i18n.getKey('numerator')
                            },
                            {
                                xtype: 'numberfield',
                                itemId: 'denominator',
                                name: 'denominator',
                                fieldLabel: i18n.getKey('denominator')
                            },
                            {
                                xtype: 'numberfield',
                                itemId: 'quantity',
                                name: 'quantity',
                                fieldLabel: i18n.getKey('quantity') + i18n.getKey('value')
                            }
                        ]
                    },
                    {
                        name: 'isPrimary',
                        xtype: 'checkbox',
                        text: i18n.getKey('isPrimary'),
                        itemId: 'isPrimary',
                        fieldLabel: i18n.getKey('isPrimary')
                    },
                    {
                        name: 'clonedIndex',
                        xtype: 'numberfield',
                        allowBlank: true,
                        minValue: -1,
                        allowDecimals: true,
                        itemId: 'clonedIndex',
                        fieldLabel: i18n.getKey('clonedIndex')
                    },
                    {
                        name: 'mbiId',
                        xtype: 'textfield',
                        itemId: 'mbiId',
                        fieldLabel: i18n.getKey('原bomItemId')
                    },
                    {
                        name: 'roundPointTypes',
                        itemId: 'roundPointTypes',
                        xtype: 'gridcombo',
                        fieldLabel: i18n.getKey('roundingPointType'),
                        valueField: '_id',
                        displayField: 'name',
                        allowBlank: false,
                        multiSelect: true,
                        store: roundingPointTypeStore,
                        editable: false,
                        matchFieldWidth: false,
                        gridCfg: {
                            height: 280,
                            width: 550,
                            selType: 'checkboxmodel',
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    width: 40
                                },
                                {
                                    text: i18n.getKey('id'),
                                    width: 80,
                                    tdCls: 'vertical-middle',
                                    dataIndex: '_id'
                                },
                                {
                                    text: i18n.getKey('name'),
                                    width: 200,
                                    tdCls: 'vertical-middle',
                                    dataIndex: 'name'
                                },
                                {
                                    text: i18n.getKey('description'),
                                    dataIndex: 'description',
                                    xtype: 'gridcolumn',
                                    flex: 1,
                                    tdCls: 'vertical-middle',
                                }
                            ],
                            bbar: Ext.create('Ext.PagingToolbar', {
                                store: roundingPointTypeStore,
                                //displayInfo : true,  是否显示，分页信息
                                //displayMsg : 'Displaying {0} - {1} of {2}', //显示的分页信息
                                emptyMsg: i18n.getKey('noData')
                            })
                        }
                    }
                ]
            }
        };
        me.callParent();
    }
})
