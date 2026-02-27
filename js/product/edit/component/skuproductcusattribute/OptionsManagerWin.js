Ext.define("CGP.product.edit.component.skuproductcusattribute.OptionsManagerWin", {
    extend: 'Ext.window.Window',

    modal: true,
    closeAction: 'hidden',
    width: document.body.clientWidth / 2,
    height: document.body.clientHeight / 1.5,
    layout: 'border',
    initComponent: function () {
        var me = this;

        me.title = i18n.getKey('options');
        me.items= [Ext.create("Ext.grid.Panel",{
            store: me.optionStore,
            region: 'center',
            columns: [
                {
                    xtype: 'actioncolumn',
                    itemId: 'actioncolumn',
                    width: 30,
                    items: [
                        {
                            iconCls: 'icon_remove',
                            itemId: 'actionEdit',
                            handler: me.removeFn
                        }
                    ]

                },
                {
                    dataIndex: 'name',
                    text: i18n.getKey('name'),
                    editor: {
                        allowBlank: false
                    }
                },
                {
                    dataIndex: 'sortOrder',
                    text: i18n.getKey('sortOrder'),
                    editor: {
                        allowBlank: false
                    }
                },
                {
                    dataIndex: 'imageUrl',
                    text: i18n.getKey('imageUrl'),
                    editor: {
                        allowBlank: true
                    }
                }
            ],
            tbar: [
                {
                    text: i18n.getKey('addOption'),
                    handler: me.addOption
                }
            ],
            plugins: [me.rowEditing]
        })],
        me.listeners = {
            hide: function (w) {
                var attributeId = me.attributeId;
                var record = me.store.getById(attributeId);
                var options = [];
                me.optionStore.each(function (option) {
                    options.push(option.data);
                })
                record.set('options', options);
                console.log(me.store.getById(attributeId));
            }
        };
        me.callParent(arguments);
    }
})