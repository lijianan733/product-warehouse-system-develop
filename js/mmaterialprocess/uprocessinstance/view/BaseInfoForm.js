/**
 * Created by nan on 2020/3/12.
 */
Ext.define('CGP.mmaterialprocess.uprocessinstance.view.BaseInfoForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    requires: ['Ext.ux.form.ErrorStrickForm'],
    itemId: 'baseInfoForm',
    defaults: {
        allowBlank: true,
        padding: '10 25 0 25',
        width: 400
    },
    setValue: function (data) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.getName() == 'io') {
                item.el.query('a')[0].text = data[item.getName()].idReference;
            } else if (item.getName() == 'rawProcess') {
                if (data['rawProcess'] && data['rawProcess'].tech)
                    item.el.query('a')[0].text = data['rawProcess'].tech._id;

            } else if (item.xtype == 'gridfieldwithcrud') {
                item.setSubmitValue(data[item.getName()]);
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
        var controller = Ext.create('CGP.mmaterialprocess.uprocessinstance.controller.Controller');
        var UProcessStore = Ext.create('CGP.mmaterialprocess.uprocess.store.UProcessStore', {});
        me.items = [
            {
                xtype: 'textfield',
                fieldLabel: i18n.getKey('jobTimes'),
                name: 'jobTimes',
                itemId: 'jobTimes',
            },
            {
                xtype: 'textfield',
                fieldLabel: i18n.getKey('description'),
                name: 'description',
                itemId: 'description'
            },
            {
                xtype: 'uxfieldcontainer',
                defaults: {},
                labelAlign: 'left',
                fieldLabel: i18n.getKey('工序参数'),
                name: 'args',
                itemId: 'args',
                layout: 'fit',
                getValue: function () {
                    var me = this;
                    return me.getComponent('variables').getValue();
                },
                setValue: function (data) {
                    var me = this;
                    var variablesBtn = me.getComponent('variables');
                    variablesBtn.rawData = data;
                },
                setReadOnly: function () {//不做处理
                },
                isValid: function () {
                    var me = this;
                    var variables = me.getComponent('variables');
                    if (me.disabled == false) {
                        if (variables.rawData) {
                            return true;
                        } else {
                            return false;
                        }
                    } else {
                        return true;
                    }

                },
                getErrors: function () {
                    return ['不予许为空'];
                },
                items: [
                    {
                        xtype: 'button',
                        name: 'variables',
                        itemId: 'variables',
                        rawData: null,
                        text: i18n.getKey('edit'),
                        getValue: function () {
                            var me = this;
                            return me.rawData;
                        },
                        setVale: function (data) {
                            var me = this;
                            me.rawData = data;
                        },
                        getName: function () {
                            return this.name;
                        },
                        handler: function (variableBtn) {
                            Ext.create('Ext.ux.window.ShowJsonDataWindowV2', {
                                height: 620,
                                editable: true,
                                showValue: true,
                                isHiddenRawDateForm: true,
                                rawData: variableBtn.rawData,
                                title: i18n.getKey('edit') + i18n.getKey('variables'),
                                bbar: [
                                    '->',
                                    {
                                        xtype: 'button',
                                        text: i18n.getKey('confirm'),
                                        iconCls: 'icon_agree',
                                        handler: function (btn) {
                                            var win = btn.ownerCt.ownerCt;
                                            variableBtn.rawData = btn.ownerCt.ownerCt.getValue();
                                            win.close();
                                        }
                                    },
                                    {
                                        xtype: 'button',
                                        text: i18n.getKey('cancel'),
                                        iconCls: 'icon_cancel',
                                        handler: function (btn) {
                                            var win = btn.ownerCt.ownerCt;
                                            win.close();
                                        }
                                    }
                                ]
                            }).show();

                        }
                    }
                ]
            },
            {
                xtype: 'gridfieldwithcrud',
                name: 'core',
                itemId: 'core',
                fieldLabel: i18n.getKey('原来的工序'),
                minHeight: 100,
                allowBlank: true,
                allowEdit: false,
                winTitle: i18n.getKey('add') + i18n.getKey('UProcess'),
                gridConfig: {
                    renderTo: JSGetUUID(),
                    autoScroll: true,
                    minHeight: 100,
                    maxHeight: 200,
                    width: 500,
                    store: Ext.create('Ext.data.Store', {
                        autoSync: true,
                        fields: [
                            {
                                name: 'idReference',
                                type: 'string'
                            },
                            {
                                name: '_id',
                                type: 'string'
                            },
                            {
                                name: 'clazz',
                                type: 'string'
                            },
                            {
                                name: 'itemsCount',
                                type: 'int'
                            }
                        ], data: [],
                    }),
                    columns: [
                        {
                            xtype: 'actioncolumn',
                            itemId: 'actioncolumn',
                            width: 30,
                            sortable: false,
                            tdCls: 'vertical-middle',
                            resizable: false,
                            menuDisabled: true,
                            items: [
                                {
                                    iconCls: 'icon_remove icon_margin',
                                    itemId: 'actionremove',
                                    tooltip: 'Remove',
                                    handler: function (view, rowIndex, colIndex) {
                                        var store = view.getStore();
                                        store.removeAt(rowIndex);
                                    }
                                }
                            ]
                        },
                        {
                            xtype: 'rownumberer',
                            width: 60,
                            tdCls: 'vertical-middle',
                        },
                        {
                            text: i18n.getKey('UProcess') + i18n.getKey('id'),
                            dataIndex: 'idReference',
                            width: 120,
                            tdCls: 'vertical-middle',
                            itemId: 'id',
                            xtype: 'componentcolumn',
                            renderer: function (value, metadata, record) {
                                
                                value = value ? value : record.raw._id;
                                metadata.tdAttr = 'data-qtip="查看' + value + '"';
                                return {
                                    xtype: 'displayfield',
                                    value: '<a href="#")>' + value + '</a>',
                                    listeners: {
                                        render: function (display) {
                                            var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                            var ela = Ext.fly(a); //获取到a元素的element封装对象
                                            ela.on("click", function () {
                                                JSOpen({
                                                    id: "uprocesspage" + JSGetUUID(),
                                                    url: path + 'partials/mmaterialprocess/uprocess/main.html?_id=' + value,
                                                    title: i18n.getKey('check') + i18n.getKey('UProcess'),
                                                    refresh: true
                                                });
                                            });
                                        }
                                    }
                                };
                            }
                        },
                        {
                            text: i18n.getKey('itemsCount'),
                            dataIndex: 'itemsCount',
                            itemId: 'itemsCount',
                            tdCls: 'vertical-middle',
                            width: 100
                        }, {
                            text: i18n.getKey('type'),
                            dataIndex: 'clazz',
                            tdCls: 'vertical-middle',
                            itemId: 'clazz',
                            flex: 1,
                            renderer: function (value) {
                                return value.split('.').pop();
                            }

                        }
                    ]
                },
                saveHandler: function (btn) {
                    var form = btn.ownerCt.ownerCt;
                    var win = form.ownerCt;
                    if (form.isValid()) {
                        var data = form.getComponent('core')._grid.getSelectionModel().getSelection();
                        if (win.createOrEdit == 'create') {
                            win.outGrid.store.add(data);
                        }
                        win.close();
                    }
                },
                formItems: [
                    {
                        name: 'core',
                        itemId: 'core',
                        xtype: 'gridfield',
                        padding: '0',
                        width: 550,
                        editable: false,
                        store: UProcessStore,
                        matchFieldWidth: false,
                        gridConfig: {
                            store: UProcessStore,
                            height: 280,
                            selType: 'checkboxmodel',
                            border: false,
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
                                    width: 200,
                                    tdCls: 'vertical-middle',
                                    dataIndex: 'description'
                                },

                                {
                                    text: i18n.getKey('type'),
                                    flex: 1,
                                    tdCls: 'vertical-middle',
                                    dataIndex: 'clazz',
                                    renderer: function (value) {
                                        return value.split('.').pop();
                                    }
                                }
                            ],
                            bbar: Ext.create('Ext.PagingToolbar', {
                                store: UProcessStore,
                                emptyMsg: i18n.getKey('noData')
                            })
                        },
                        listeners: {
                            beforerender: function () {
                                var excludeIds = this.ownerCt.ownerCt.gridField.getSubmitValue();
                                var excludeIds = excludeIds.map(function (item) {
                                    return item._id;
                                })
                                this.store.proxy.extraParams = {
                                    filter: Ext.JSON.encode([{
                                        name: 'excludeIds',
                                        type: 'string',
                                        value: '[' + excludeIds.toString() + ']'
                                    }])
                                }
                                this.store.load();
                            }
                        }
                    }
                ],
            }
        ];
        me.callParent();
    }
})
