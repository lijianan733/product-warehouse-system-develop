/**
 * Created by nan on 2020/3/12.
 */
Ext.define('CGP.mmaterialprocess.umuinstance.view.BaseInfoForm', {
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
        var umus = data['umus'];
        var umu = data['umu'];
        data.umuDisplay = [];
        if (umus) {
            data.umuDisplay = umus;
        }
        if (umu && umus.length == 0) {
            data.umuDisplay = [umu];
        }
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.diySetValue) {
                item.diySetValue(data[item.getName()]);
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
        me.items = [
            {
                xtype: 'textfield',
                fieldLabel: i18n.getKey('description'),
                name: 'description',
                itemId: 'description'
            },
            {
                xtype: 'checkbox',
                fieldLabel: i18n.getKey('isComponent'),
                name: 'isComponent2',
                itemId: 'isComponent2'
            },
            {
                xtype: 'textfield',
                fieldLabel: i18n.getKey('barCode'),
                name: 'barCode',
                itemId: 'barCode',
            },
            /*
                        {
                            xtype: 'displayfield',
                            fieldLabel: i18n.getKey('UMU'),
                            name: 'umu',
                            itemId: 'umu',
                            value: '<a href="#">asdfasdfasf</a>',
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
            */
            {
                xtype: 'gridfieldextendcontainer',
                fieldLabel: i18n.getKey('UMU'),
                name: 'umuDisplay',
                itemId: 'umuDisplay',
                gridConfig: {
                    width: 400,
                    allowBlank: true,
                    store: {
                        xtype: 'store',
                        fields: [
                            {name: 'itemsCount', type: 'number'},
                            {name: 'idReference', type: 'string'},
                        ],
                        data: []
                    },
                    columns: [
                        {
                            xtype: 'atagcolumn',
                            text: i18n.getKey('id'),
                            dataIndex: 'idReference',
                            flex: 1,
                            clickHandler: function (value, metaData, record) {
                                JSOpen({
                                    id: 'umupage' + JSGetUUID(),
                                    url: path + "partials/mmaterialprocess/umu/main.html?_id=" + value,
                                    title: i18n.getKey('check') + i18n.getKey('UMU'),
                                    refresh: true
                                });
                            }
                        },

                    ],
                },
                diySetValue: function (data) {
                    var me = this;
                    me._grid.store.loadData(data);
                }
            }
        ];
        me.callParent();
    }
})
