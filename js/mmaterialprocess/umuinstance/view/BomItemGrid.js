/**
 * Created by nan on 2020/3/12.
 */
Ext.define('CGP.mmaterialprocess.umuinstance.view.BomItemGrid', {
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
        var controller = Ext.create('CGP.mmaterialprocess.umuinstance.controller.Controller');
        var UMUInstanceStore = Ext.create('CGP.mmaterialprocess.umuinstance.store.UMUInstanceStore');
        me.store = Ext.create('Ext.data.Store', {
            proxy: {
                type: 'memory'
            },
            model: 'CGP.mmaterialprocess.umuinstance.model.UCompleteBomItem',
            data: me.value || []
        });
        me.columns = [
            {
                xtype: 'rownumberer'
            },
            {
                text: i18n.getKey('id'),
                dataIndex: '_id',
                tdCls: 'vertical-middle',
                itemId: '_id',
                width: 100
            },
            {
                tdCls: 'vertical-middle',
                text: i18n.getKey('UMUInstance'),
                dataIndex: 'material',
                width: 150,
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
                                        url: path + "partials/mmaterialprocess/umuinstance/main.html?_id=" + (value.idReference || value._id),
                                        title: i18n.getKey('check') + i18n.getKey('umu'),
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
                tdCls: 'vertical-middle',
                itemId: 'mbiId',
                width: 150
            },
            {
                text: i18n.getKey('qty'),
                dataIndex: 'qty',
                itemId: 'qty',
                tdCls: 'vertical-middle',
            },
            {
                text: i18n.getKey('clonedIndex'),
                dataIndex: 'clonedIndex',
                itemId: 'clonedIndex',
                tdCls: 'vertical-middle',
            },
            {
                text: i18n.getKey('isPrimary'),
                dataIndex: 'isPrimary',
                itemId: 'isPrimary',
                tdCls: 'vertical-middle',
                flex: 1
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
                                if (item.getName() == 'material') {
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
                        name: 'material',
                        itemId: 'material',
                        xtype: 'gridcombo',
                        fieldLabel: i18n.getKey('UMUInstance'),
                        displayField: 'description',
                        valueField: '_id',
                        store: UMUInstanceStore,
                        multiSelect: false,
                        isLike: false,
                        editable: false,
                        matchFieldWidth: false,
                        gridCfg: {
                            store: UMUInstanceStore,
                            height: 300,
                            width: 550,
                            tbar: {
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
                                        labelWidth: 40
                                    },
                                    {
                                        xtype: 'textfield',
                                        fieldLabel: i18n.getKey('name'),
                                        name: 'name',
                                        labelWidth: 40
                                    },
                                    '->',
                                    {
                                        xtype: 'button',
                                        text: i18n.getKey('search'),
                                        handler: controller.searchTech,
                                        width: 80
                                    },
                                    {
                                        xtype: 'button',
                                        text: i18n.getKey('clear'),
                                        handler: controller.clearParams,
                                        width: 80
                                    }
                                ]
                            },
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
                                    text: i18n.getKey('description'),
                                    flex: 1,
                                    tdCls: 'vertical-middle',
                                    dataIndex: 'description'
                                }
                            ],
                            bbar: Ext.create('Ext.PagingToolbar', {
                                store: UMUInstanceStore,
                                displayInfo: true, // 是否 ? 示， 分 ? 信息
                                displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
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
                    }
                ]
            }
        }
        me.callParent();
    }
})
