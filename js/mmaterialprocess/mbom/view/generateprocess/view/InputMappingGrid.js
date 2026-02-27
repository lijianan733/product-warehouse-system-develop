/**
 * Created by nan on 2019/5/20.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.generateprocess.view.InputMappingGrid', {
    extend: 'Ext.grid.Panel',
    itemId: 'inputMappingGrid',
    viewConfig: {
        enableTextSelection: true
    },
    id: 'inputMappingGrid',
    isReadOnly: false,
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.view.generateprocess.controller.Controller');
        me.columns = [
            {
                xtype: 'rownumberer',
                tdCls: 'vertical-middle'
            },
            {
                xtype: 'actioncolumn',
                width: 50,
                tdCls: 'vertical-middle',
                items: [
                    {
                        iconCls: me.isReadOnly ? 'icon_query' : 'icon_edit icon_margin',  // Use a URL in the icon config
                        tooltip: me.isReadOnly ? i18n.getKey('check') : 'Edit',
                        handler: function (gridView, rowIndex, colIndex, a, b, record) {
                            var grid = gridView.ownerCt;
                            var win = Ext.create('CGP.mmaterialprocess.mbom.view.generateprocess.view.AddInputMappingWindow', {
                                createOrEdit: 'edit',
                                isReadOnly: me.isReadOnly,
                                grid: grid,
                                record: record
                            })
                            win.show();
                        }
                    },
                    {
                        iconCls: 'icon_remove icon_margin',
                        tooltip: 'Delete',
                        disabled: me.isReadOnly,
                        handler: function (view, rowIndex, colIndex, a, b, record) {
                            var store = view.getStore();
                            var constraintId = record.getId();
                            Ext.Msg.confirm('提示', '确定删除？', callback);

                            function callback(id) {
                                if (id === 'yes') {
                                    store.proxy.data.splice(rowIndex, 1);
                                    store.load();
                                }
                            }
                        }
                    }
                ]
            },
            {
                text: i18n.getKey('techPath'),
                width: 200,
                tdCls: 'vertical-middle',
                xtype: 'valueexcomponentcolumn',
                dataIndex: 'techPath',
                canChangeValue: !me.isReadOnly
            },
            {
                text: i18n.getKey('输入物料'),
                width: 200,
                tdCls: 'vertical-middle',
                dataIndex: 'materials',
                xtype: 'componentcolumn',
                renderer: function (value, metadata, record) {
                    metadata.tdAttr = 'data-qtip="输入物料"';
                    return {
                        xtype: 'displayfield',
                        value: '<a href="#"style="color: blue" )>' + i18n.getKey('check') + i18n.getKey('inputMaterial') + '</a>',
                        listeners: {
                            render: function (display) {
                                var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                var ela = Ext.fly(a); //获取到a元素的element封装对象
                                ela.on("click", function () {
                                    controller.checkInputMaterial(value);
                                });
                            }
                        }
                    };
                }
            },
            {
                text: i18n.getKey('condition'),
                dataIndex: 'condition',
                tdCls: 'vertical-middle',
                xtype: 'valueexcomponentcolumn',
                nullCanEdit: false,
                flex: 1,
                canChangeValue: !me.isReadOnly
            }
        ];
        me.tbar = [{
            xtype: 'button',
            text: i18n.getKey('add'),
            iconCls: 'icon_add',
            itemId: 'addBtn',
            disabled: me.isReadOnly,
            handler: function () {
                var win = Ext.create('CGP.mmaterialprocess.mbom.view.generateprocess.view.AddInputMappingWindow', {
                    grid: me,
                    createOrEdit: 'create'
                });
                win.show();
            }
        }];
        me.store = Ext.create('Ext.data.Store', {
            pageSize: 25,
            fields: [
                {
                    name: 'techPath',
                    type: 'object'
                },
                {
                    name: 'materials',
                    type: 'array'
                },
                {
                    name: 'condition',
                    type: 'object'
                }
            ],
            data: [],
            autoSync: true,
            proxy: {
                type: 'pagingmemory',
                reader: {
                    type: 'json'
                }
            }
        });
        me.bbar = Ext.create('Ext.PagingToolbar', {
            store: me.store,
            displayInfo: true, // 是否 ? 示， 分 ? 信息
            displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
            emptyMsg: i18n.getKey('noData')
        });
        me.callParent();
    }
})
