/**
 * Created by nan on 2020/3/12.
 */
Ext.define('CGP.mmaterialprocess.uprocess.view.BaseInfoForm', {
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
            } else if (item.getName() == 'rawProcessTech') {
                if (data['rawProcess'] && data['rawProcess'].tech)
                    item.el.query('a')[0].text = data['rawProcess'].tech.name + '(' + data['rawProcess'].tech._id + ')';

            } else if (item.getName() == 'rawProcessIo') {
                if (data['rawProcess'] && data['rawProcess'].io)
                    item.el.query('a')[0].text = data['rawProcess'].io.name + '(' + data['rawProcess'].io._id + ')';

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
        var controller = Ext.create('CGP.mmaterialprocess.uprocess.controller.Controller');
        me.items = [
            {
                xtype: 'displayfield',
                fieldLabel: i18n.getKey('源工序工艺'),
                name: 'rawProcessTech',
                itemId: 'rawProcessTech',
                value: '<a href="#")>无</a>',
                listeners: {
                    render: function (display) {
                        
                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                        ela.on("click", function (event, el) {
                            if (el.text != '无') {
                                var id = a.text.split(/[(,)]/)[1];//获取到括号里的值
                                JSOpen({
                                    id: 'technologypage',
                                    url: path + "partials/mmaterialprocess/technology/main.html?_id=" + id,
                                    title: i18n.getKey('technology'),
                                    refresh: true
                                });
                            }
                        });
                    }
                }
            },
            {
                xtype: 'displayfield',
                fieldLabel: i18n.getKey('源工序产物(MMU)'),
                name: 'rawProcessIo',
                itemId: 'rawProcessIo',
                value: '<a href="#")>无</a>',
                listeners: {
                    render: function (display) {
                        
                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                        ela.on("click", function (event, el) {
                            if (el.text != '无') {
                                var id = el.text.split(/[(,)]/)[1];//获取到括号里的值
                                var MMDetial = controller.getMMDetail(id);
                                if (MMDetial.state == 'Effective') {
                                    JSOpen({
                                        id: 'mbom_material' + '_edit' + JSGetUUID(),
                                        url: path + "partials/mmaterialprocess/mbom/editreadonly.html?materialId=" + id + '&isOnly=true',
                                        title: i18n.getKey('produce') + i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + id + ')',
                                        refresh: true
                                    });
                                } else {
                                    JSOpen({
                                        id: 'mbom_material' + '_edit' + JSGetUUID(),
                                        url: path + "partials/mmaterialprocess/mbom/edit.html?materialId=" + id + '&isOnly=true',
                                        title: i18n.getKey('produce') + i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + id + ')',
                                        refresh: true
                                    });
                                }
                            }
                        });
                    }
                }
            },
            {
                xtype: 'displayfield',
                fieldLabel: i18n.getKey('输出的UMU'),
                name: 'io',
                itemId: 'io',
                value: '<a href="#")>无</a>',
                listeners: {
                    render: function (display) {
                        
                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                        ela.on("click", function (event, el) {
                            if (el.text != '无') {
                                JSOpen({
                                    id: 'umupage' + JSGetUUID(),
                                    url: path + "partials/mmaterialprocess/umu/main.html?_id=" + el.text,
                                    title: i18n.getKey('check') + i18n.getKey('UMU'),
                                    refresh: true
                                });
                            }
                        });
                    }
                }
            },
            {
                xtype: 'textfield',
                fieldLabel: i18n.getKey('description'),
                name: 'description',
                itemId: 'description'
            },
            {
                xtype: 'textfield',
                fieldLabel: i18n.getKey('itemsCount'),
                name: 'itemsCount',
                itemId: 'itemsCount',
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
                name: 'optionalResources',
                itemId: 'optionalResources',
                fieldLabel: i18n.getKey('optional Resources'),
                width: 800,
                minHeight: 100,
                allowBlank: true,
                gridConfig: {
                    renderTo: JSGetUUID(),
                    autoScroll: true,
                    minHeight: 100,
                    maxHeight: 200,
                    store: Ext.create('Ext.data.Store', {
                        autoSync: true,
                        fields: [
                            {name: 'device', type: 'object'},
                            {name: 'efficiency', type: 'string'},
                            {name: 'leadTime', type: 'number'},
                            {name: 'postTime', type: 'number'}

                        ],
                        data: []
                    }),
                    columns: [
                        {
                            xtype: 'rownumberer'
                        },
                        {
                            text: i18n.getKey('useableDevices'),
                            dataIndex: 'device',
                            tdCls: 'vertical-middle',
                            width: 150,
                            xtype: 'componentcolumn',
                            renderer: function (value, metadata, record) {
                                
                                metadata.tdAttr = 'data-qtip="查看机台"';
                                return {
                                    xtype: 'displayfield',
                                    value: '<a href="#")>' + value.idReference + '</a>',
                                    listeners: {
                                        render: function (display) {
                                            var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                            var ela = Ext.fly(a); //获取到a元素的element封装对象
                                            ela.on("click", function () {
                                                JSOpen({
                                                    id: 'useabledevicespage',
                                                    url: path + "partials/mmaterialprocess/useabledevices/main.html?_id=" + value['idReference'],
                                                    title: i18n.getKey('useableDevices'),
                                                    refresh: true
                                                });
                                            });
                                        }
                                    }
                                };
                            }
                        },
                        {
                            text: i18n.getKey('machine')+i18n.getKey('efficiency'),
                            dataIndex: 'efficiency',
                            tdCls: 'vertical-middle',
                            width: 100
                        },
                        {
                            text: i18n.getKey('前置时间'),
                            dataIndex: 'leadTime',
                            tdCls: 'vertical-middle',

                        }, {
                            text:i18n.getKey('后置时间'),
                            dataIndex: 'postTime',
                            tdCls: 'vertical-middle',
                            flex: 1
                        }
                    ]
                },
                setValueHandler: function () {
                    var win = this;
                    var data = win.record.getData();
                    var form = win.getComponent('form');
                    form.items.items.forEach(function (item) {
                        if (item.disabled == false) {
                            if (item.xtype == 'gridcombo') {
                                item.setInitialValue([data[item.getName()]]);
                            }
                            if (item.getName() == 'device') {
                                item.setValue(data['device'].code);
                            } else {
                                item.setValue(data[item.getName()]);

                            }
                        }
                    })
                },
                saveHandler: function (btn) {
                    var form = btn.ownerCt.ownerCt;
                    var win = form.ownerCt;
                    if (form.isValid()) {
                        var data = {};
                        form.items.items.forEach(function (item) {
                            if (item.disabled == false) {
                                if (item.getName() == 'device') {
                                    data['device'] = {
                                        code: item.getValue()
                                    }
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
                formItems: [
                    {
                        name: 'device',
                        itemId: 'device',
                        xtype: 'textfield',
                        allowBlank: true,
                        fieldLabel: i18n.getKey('device'),
                    },
                    {
                        name: 'efficiency',
                        itemId: 'efficiency',
                        allowBlank: true,
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('machine')+i18n.getKey('efficiency')
                    },
                    {
                        name: 'leadTime',
                        itemId: 'leadTime',
                        allowBlank: true,
                        xtype: 'numberfield',
                        minValue: 0,
                        fieldLabel: i18n.getKey('前置时间')
                    },
                    {
                        name: 'postTime',
                        itemId: 'postTime',
                        allowBlank: true,
                        xtype: 'numberfield',
                        minValue: 0,
                        fieldLabel:i18n.getKey('后置时间')
                    },
                ],
            }
        ];
        me.callParent();
    }
})
