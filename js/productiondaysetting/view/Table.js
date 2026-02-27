Ext.syncRequire([
    'CGP.productiondaysetting.controller.Controller'
])
Ext.define("CGP.productiondaysetting.view.Table", {
    alias: 'widget.table',
    extend: 'Ext.ux.form.field.GridFieldExtendContainer',
    layout: 'fit',
    bodyStyle: 'padding:10px',
    defaults: {
        width: 80
    },
    readOnly: false,
    /**
     * 最后一条记录的值必须为一极值
     * @returns {*}
     */
    diyGetValue: function () {
        var me = this;
        var data = me.store.proxy.data;
        if (data.length > 0) {
            me.store.getAt(data.length - 1).set('to', 2147483647);
            data[data.length - 1].to = 2147483647;
        }
        me.store.load();
        return me.store.proxy.data;
    },
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.productiondaysetting.controller.Controller');
        me.gridConfig = {
            store: me.store,
            layout: 'fit',
            tbar: [
                {
                    text: i18n.getKey('add'),
                    iconCls: 'icon_add',
                    disabled: me.readOnly,
                    handler: function () {
                        controller.createTableWin(me, null, 'add', null, me.store);
                    }
                }, {
                    xtype: 'displayfield',
                    value: '<strong style="color: red;font-weight: bold;">' +
                        i18n.getKey('注意：最后一条记录的最大数量必须为2147483647,以保证数据完备;如果不是,则保存后自动变为该值') + '</strong>'
                }
            ],
            columns: [
                {
                    xtype: 'rownumberer',
                    tdCls: 'vertical-middle',
                    width: 50,
                },
                {
                    xtype: 'actioncolumn',
                    itemId: 'actioncolumn',
                    dataIndex: '_id',
                    width: 50,
                    sortable: false,
                    resizable: false,
                    menuDisabled: true,
                    items: [
                        {
                            iconCls: 'icon_edit icon_margin',
                            itemId: 'actionedit',
                            tooltip: 'Edit',
                            disabled: me.readOnly,
                            handler: function (view, rowIndex, colIndex) {
                                var store = view.getStore();
                                var record = store.getAt(rowIndex);
                                var data = record['data'];
                                controller.createTableWin(me, data, 'edit', rowIndex, me.store);
                            }
                        },
                        {
                            iconCls: 'icon_remove icon_margin',
                            itemId: 'actionremove',
                            tooltip: 'Remove',
                            disabled: me.readOnly,
                            handler: function (view, rowIndex) {
                                Ext.Msg.confirm('提示', '确定删除？', function (select) {
                                    if (select === 'yes') {
                                        var store = view.getStore();
                                        store.proxy.data.splice(rowIndex, 1);
                                        store.load();
                                    }
                                });
                            }
                        },
                    ]
                },
                {
                    dataIndex: 'countscope',
                    width: 250,
                    text: i18n.getKey('countScope'),
                },
                {
                    dataIndex: 'datescope',
                    flex: 1,
                    text: i18n.getKey('所需生产时间(天)'),
                }
            ]
        };
        me.callParent();
    }
})