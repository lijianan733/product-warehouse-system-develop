/**
 * Created by nan on 2020/3/17.
 */
Ext.define('CGP.mmaterialprocess.uprocessinstance.view.OutputGrid', {
    extend: 'Ext.ux.grid.GridWithCRUD',
    itemId: 'outputGrid',
    value: null,//初始的数据集
    setValue: function (data) {
        var me = this;
        me.store.loadData(data.outputs || []);
    },
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.uprocessinstance.controller.Controller');
        var UMUInstanceStore = Ext.create('CGP.mmaterialprocess.umuinstance.store.UMUInstanceStore');
        me.store = Ext.create('Ext.data.Store', {
            proxy: {
                type: 'memory'
            },
            fields: [
                {
                    name: 'material',
                    type: 'object'
                },
                {
                    name: 'qty',
                    type: 'number'
                },
                {
                    name: 'loss',
                    type: 'object'
                },
                {
                    name: 'clazz',
                    type: 'string',
                    defaultValue: 'com.qpp.qris.prepss.domain.process.UProcessIO'
                }
            ],
            data: me.value || []
        });
        me.columns = [
            {
                tdCls: 'vertical-middle',
                text: i18n.getKey('UMU') + i18n.getKey('instance'),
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
                                        id: 'umuinstancepage' + JSGetUUID(),
                                        url: path + "partials/mmaterialprocess/unuinstance/main.html?_id=" + value,
                                        title: i18n.getKey('check') + i18n.getKey('UMUInstance'),
                                        refresh: true
                                    });
                                });
                            }
                        }
                    };
                }
            },
            {
                text: i18n.getKey('qty'),
                dataIndex: 'qty',
                itemId: 'qty',
                tdCls: 'vertical-middle',
            },
            {
                text: i18n.getKey('materialLoss'),
                dataIndex: 'loss',
                itemId: 'loss',
                tdCls: 'vertical-middle',
                flex: 1,
                renderer: function (value, mateData, record) {
                    var result = '';
                    if (value) {
                        result += i18n.getKey('minLoss') + ':' + (value.minloss || 0) + ',<br>'
                        result += i18n.getKey('lossBase') + ':' + (value.lossBase || 0) + ',<br>'
                        result += i18n.getKey('lossRatio') + ':' + (value.lossRatio || 0) + ''
                    }
                    return '<div style="white-space:normal;word-wrap:break-word; overflow:hidden;">' + result + '</div>'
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
                        fieldLabel: i18n.getKey('UMU') + i18n.getKey('instance'),
                        displayField: 'description',
                        valueField: '_id',
                        store: UMUInstanceStore,
                        multiSelect: false,
                        isLike: false,
                        editable: false,
                        matchFieldWidth: false,
                        gridCfg: {
                            store: UMUInstanceStore,
                            height: 280,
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
                                    width: 60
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
                        fieldLabel: i18n.getKey('materialLoss'),
                        itemId: 'loss',
                        name: 'loss',
                        allowBlank: true,
                        defaults: {
                            labelWidth: 80,
                            margin: '5 0 5 50',
                            width: 300,
                            allowBlank: true,
                            hideTrigger: false,
                        },
                        items: [
                            {
                                xtype: 'numberfield',
                                itemId: 'minloss',
                                name: 'minloss',
                                fieldLabel: i18n.getKey('minLoss')
                            },
                            {
                                xtype: 'numberfield',
                                itemId: 'lossBase',
                                name: 'lossBase',
                                fieldLabel: i18n.getKey('lossBase')
                            },
                            {
                                xtype: 'numberfield',
                                itemId: 'lossRatio',
                                name: 'lossRatio',
                                fieldLabel: i18n.getKey('lossRatio')
                            }
                        ]
                    }
                ]
            }
        };
        me.callParent();
    }
})
