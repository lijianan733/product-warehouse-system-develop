Ext.define("CGP.mmaterialprocess.technology.view.RoutingChildren", {
    extend: "Ext.grid.Panel",
    itemId: 'techChildren',
    viewConfig: {
        plugins: [
            Ext.create('Ext.grid.plugin.DragDrop', {})
        ],
        listeners: {
            'drop': function () {
                this.refresh();
            }
        },
        enableTextSelection: true
    },
    defaults: {
        width: 150
    },

    initComponent: function () {
        var me = this;

        me.title = i18n.getKey('routingChildren');
        var controller = Ext.create('CGP.mmaterialprocess.technology.controller.Controller');
        me.store = Ext.create('Ext.data.Store', {
            idProperty: 'id',
            fields: [
                {
                    name: 'id',
                    type: 'string',
                    convert: function (value, record) {
                        return record.raw._id + '-' + JSGetUUID()
                    }
                },
                {
                    name: '_id',
                    type: 'string'
                },
                {
                    name: 'name',
                    type: 'string'
                },
                {
                    name: 'code',
                    type: 'string'
                },
                {
                    name: 'description',
                    type: 'string'
                },
                {
                    name: 'clazz',
                    type: 'string',
                    defaultValue: ''
                },
                {
                    name: 'catalog',
                    type: 'object'
                },
                {
                    name: 'rtType',
                    type: 'object',
                    defaultValue: undefined
                },
                {
                    name: 'rtObject',
                    type: 'object',
                    defaultValue: undefined
                }, {
                    name: 'children',
                    type: 'array'
                }
            ],
            proxy: {
                type: 'uxrest',
                url: mBomApiPath + 'api/eds/technologies',
                reader: {
                    type: 'json',
                    root: 'data'
                }
            },
            autoLoad: false
        });
        me.columns = [
            {
                xtype: 'actioncolumn',
                itemId: 'actioncolumn',
                sortable: false,
                resizable: false,
                width: 70,
                menuDisabled: true,
                items: [
                    {
                        iconCls: 'icon_remove icon_margin',
                        itemId: 'actiondelete',
                        tooltip: i18n.getKey('remove'),
                        handler: function (view, rowIndex, colIndex, a, b, record) {
                            var store = view.getStore();
                            Ext.Msg.confirm('提示', '确定删除？', callback);

                            function callback(id) {
                                if (id === 'yes') {
                                    store.removeAt(rowIndex);
                                }
                            }
                        }
                    }
                ]
            },
            {
                dataIndex: '_id',
                text: i18n.getKey('id'),
                width: 150,
                itemId: 'id'
            },
            {
                dataIndex: 'name',
                text: i18n.getKey('name'),
                width: 200,
                itemId: 'name',
                renderer: function (value, metadata) {
                    metadata.tdAttr = 'data-qtip="' + value + '"';
                    return value;
                }
            },
            {
                text: i18n.getKey('code'),
                dataIndex: 'code',
                width: 180,
                xtype: 'gridcolumn',
                itemId: 'code',
                sortable: true,
                tdCls: 'vertical-middle',
                renderer: function (value, metadata) {
                    metadata.tdAttr = 'data-qtip="' + value + '"';
                    return value;
                }
            },
            {
                text: i18n.getKey('type'),
                dataIndex: 'clazz',
                xtype: 'gridcolumn',
                width: 180,
                tdCls: 'vertical-middle',
                itemId: 'type',
                sortable: false,
                renderer: function (value, metadata) {
                    var resultValue = value.split('.').pop();
                    return '<div style="color: green">' + i18n.getKey(resultValue) + '</div>';
                }
            }
        ];
        me.tbar = [
            {
                xtype: 'button',
                text: i18n.getKey('add') + 'technology',
                handler: function () {
                    var grid = this.ownerCt.ownerCt;
                    var editOrNew = 'add';
                    var filterData = grid.getStore().data.items;
                    controller.addTechs(grid.getStore(), filterData, me.data.category);
                }
            }
        ];
        me.callParent(arguments);
        me.content = me;
    },
    getValue: function () {
        var me = this;
        var dataArray = [];
        me.store.data.items.forEach(function (item) {
            var data = item.data;
            dataArray.push({
                idReference: data._id,
                clazz: data.clazz
            });
        });
        return dataArray;
    },

    refreshData: function (data) {
        var me = this;
        me.data = data;
        var store = me.getStore();
        store.proxy.url = mBomApiPath + 'api/eds/technologies/' + data._id + '/children';
        store.load();
    }

});
