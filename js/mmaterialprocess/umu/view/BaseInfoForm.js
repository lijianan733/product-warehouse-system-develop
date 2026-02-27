/**
 * Created by nan on 2020/3/12.
 */
Ext.define('CGP.mmaterialprocess.umu.view.BaseInfoForm', {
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
            if (item.xtype == 'gridfieldwithcrud') {
                item.setSubmitValue(data[item.getName()]);
            } else if (item.getName() == 'mmu') {
                console.log(item)
                item.el.query('a')[0].text = data[item.getName()].idReference;
            } else if (item.getName() == 'thumbnail') {
                console.log(item)
                if (data[item.getName()]) {
                    item.el.query('a')[0].text = data[item.getName()];
                }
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
        var controller = Ext.create('CGP.mmaterialprocess.umu.controller.Controller');
        me.items = [
            {
                xtype: 'displayfield',
                name: 'thumbnail',
                itemId: 'thumbnail',
                fieldLabel: i18n.getKey('thumbnail'),
                value: '<div title="查看预览" style="white-space:normal;word-wrap:break-word; overflow:hidden;"> <a href="#")>无</a></div>',
                listeners: {
                    render: function (display) {
                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                        ela.on("click", function (event, el) {
                            if (el.text != '无') {
                                var win = Ext.create('Ext.window.Window', {
                                    title: i18n.getKey('preview'),
                                    modal: true,
                                    constrain: true,
                                    layout: 'fit',
                                    items: []
                                });
                                var image = Ext.widget('imagecomponent', {
                                    listeners: {
                                        afterrender: function (image) {
                                            image.el.dom.onload = function (image) {
                                                win.setWidth(image.width);
                                                win.setHeight(image.height);
                                            }
                                            image.setSrc(el.text);
                                        }
                                    }
                                });
                                win.add(image);
                                win.show();
                            }
                        });
                    }
                }
            },
            {
                xtype: 'textfield',
                fieldLabel: i18n.getKey('name'),
                name: 'name',
                itemId: 'name'
            },
            {
                xtype: 'numberfield',
                fieldLabel: i18n.getKey('itemsCount'),
                name: 'itemsCount',
                itemId: 'itemsCount'
            },
            {
                xtype: 'displayfield',
                fieldLabel: i18n.getKey('MMU'),
                name: 'mmu',
                itemId: 'mmu',
                value: '<a href="#")>无</a>',
                listeners: {
                    render: function (display) {
                        
                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                        ela.on("click", function (event, el) {
                            var MMDetail = controller.getMMDetail(el.text);
                            if (MMDetail.state == 'Effective') {
                                JSOpen({
                                    id: 'mbom_material' + '_edit',
                                    url: path + "partials/mmaterialprocess/mbom/editreadonly.html?materialId=" + el.text + '&isOnly=true',
                                    title: i18n.getKey('produce') + i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + el.text + ')',
                                    refresh: true
                                });
                            } else {
                                JSOpen({
                                    id: 'mbom_material' + '_edit',
                                    url: path + "partials/mmaterialprocess/mbom/edit.html?materialId=" + el.text + '&isOnly=true',
                                    title: i18n.getKey('produce') + i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + el.text + ')',
                                    refresh: true
                                });
                            }
                        });
                    }
                }
            },
            {
                xtype: 'gridfieldwithcrud',
                name: 'content',
                itemId: 'content',
                fieldLabel: i18n.getKey('content'),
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
                            {name: 'name', type: 'string'},
                            {name: 'md5', type: 'string'}
                        ],
                        data: []
                    }),
                    columns: [
                        {
                            text: i18n.getKey('name'),
                            dataIndex: 'name',
                            tdCls: 'vertical-middle',
                            width: 100
                        },
                        {
                            text: i18n.getKey('md5'),
                            dataIndex: 'md5',
                            tdCls: 'vertical-middle',
                            flex: 1
                        }
                    ]
                },
                formItems: [
                    {
                        name: 'name',
                        itemId: 'name',
                        allowBlank: false,
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('name'),
                    },
                    {
                        name: 'md5',
                        itemId: 'md5',
                        allowBlank: false,
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('md5'),
                    },
                ],
            },
            {
                xtype: 'gridfieldwithcrud',
                name: 'itemInfos',
                itemId: 'itemInfos',
                fieldLabel: i18n.getKey('itemInfos'),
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
                            {name: 'id', type: 'string'},
                            {name: 'itemIndex', type: 'number'},
                            {name: 'md5', type: 'string'}
                        ],
                        data: []
                    }),
                    columns: [
                        {
                            text: i18n.getKey('id'),
                            dataIndex: 'id',
                            tdCls: 'vertical-middle',
                            width: 100
                        },
                        {
                            text: i18n.getKey('itemIndex'),
                            dataIndex: 'itemIndex',
                            tdCls: 'vertical-middle',
                            width: 100
                        },
                        {
                            text: i18n.getKey('md5'),
                            dataIndex: 'md5',
                            tdCls: 'vertical-middle',
                            flex: 1
                        }
                    ]
                },
                formItems: [
                    {
                        name: 'id',
                        itemId: 'id',
                        allowBlank: false,
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('id'),
                    },
                    {
                        name: 'md5',
                        itemId: 'md5',
                        allowBlank: false,
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('md5'),
                    }
                ]
            }
        ];
        me.callParent();
    }
})
