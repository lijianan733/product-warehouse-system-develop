Ext.define("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.view.EditWin", {
    extend: 'Ext.window.Window',
    modal: true,
    //resizable: false,
    layout: 'fit',
    autoScroll: true,
    maximizable: true,
    /* maximized: true,*/
    autoShow: true,
    width: 1000,
    height: '70%',
    isReadOnly: false,
    initComponent: function () {
        var me = this;
        me.title = (me.isReadOnly ? i18n.getKey('check') : me.title = i18n.getKey(me.editOrNew) + i18n.getKey('impressionMaterial'));
        me.items = [
            Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.impressionMaterial.edit', {
                    record: me.record,
                    itemId: 'impressionMaterial',
                    editOrNew: me.editOrNew,
                    store: me.store,
                    mmtId: me.mmtId,
                    data: me.data
                }
            )
        ];
        //ok按钮
        me.bbar = ['->',
            {
                text: i18n.getKey('confirm'),
                itemId: 'confirm',
                iconCls: 'icon_save',
                disabled: me.isReadOnly,
                handler: function (btn) {
                    var impressionMaterial = me.getComponent('impressionMaterial');
                    var data = impressionMaterial.getValue();
                    if (impressionMaterial.isValid()) {
                        if (me.editOrNew == 'modify') {
                            Ext.Object.each(data, function (key, value) {
                                me.record.set(key, value);
                            })
                        } else {
                            me.store.add(data);
                        }
                        me.close();
                    }
                }
            },
            {
                text: i18n.getKey('cancel'),
                itemId: 'cancel',
                iconCls: 'icon_cancel',
                handler: function (btn) {
                    me.close();
                }
            }
        ];
        me.callParent(arguments);
        me.form = me.down('form');
        me.listeners = {
            "render": function (page) {

            }
        };
    }
});





