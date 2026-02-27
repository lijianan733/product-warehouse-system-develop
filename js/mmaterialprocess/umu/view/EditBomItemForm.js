/**
 * Created by nan on 2020/3/18.
 */
Ext.define('CGP.mmaterialprocess.umu.view.EditBomItemForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    requires: ['Ext.ux.form.ErrorStrickForm'],
    itemId: 'editBomItemForm',
    defaults: {
        allowBlank: true,
        padding: '10 25 0 25',
        width: 400
    },
    setValue: function (data) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.xtype == 'gridfieldwithcrud') {
                item.setSubmitValue(data[item.getName()]);
            } else if (item.getName() == 'mm') {
                console.log(item)
                item.el.query('a')[0].text = data[item.getName()].idReference;
            } else {
                item.setValue(data[item.getName()]);
            }
        }
    },
    /**
     * 设置只读，
     * 把工具栏和actioncolumn列隐藏
     * @param isReadOnly
     */
    setReadOnly: function (isReadOnly) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            item.setReadOnly(isReadOnly);
        }
    },
    initComponent: function () {
        var me = this;
        var UMUStore = Ext.create('CGP.mmaterialprocess.umu.store.UMUStore');
        var roundingPointTypeStore = Ext.create('CGP.mmaterialprocess.roundingpointtype.store.RoundingPointTypeStore', {});
        me.items = [
            {
                xtype: 'displayfield',
                fieldLabel: i18n.getKey('UMU'),
                name: 'mm',
                itemId: 'mm',
                value: '<a href="#")>无</a>',
                listeners: {
                    render: function (display) {
                        
                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                        ela.on("click", function (event, el) {
                            JSOpen({
                                id: 'umupage' + JSGetUUID(),
                                url: path + "partials/mmaterialprocess/umu/main.html?_id=" + el.text,
                                title: i18n.getKey('check') + i18n.getKey('UMU'),
                                refresh: true
                            });
                        });
                    }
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
                setReadOnly: function (isReadOnly) {
                    var me = this;
                    me.items.items.forEach(function (item) {
                        item.setReadOnly(isReadOnly);
                    })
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
                fieldLabel: i18n.getKey('原BomItemId')
            },
            {
                name: 'roundPointTypes',
                itemId: 'roundPointTypes',
                xtype: 'gridcombo',
                fieldLabel: i18n.getKey('roundingPointType'),
                valueField: '_id',
                displayField: 'name',
                allowBlank: true,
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
        ];
        me.callParent();
    }
})
