Ext.define("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.EditSubRelationWin", {
    extend: 'Ext.window.Window',
    modal: true,
    //resizable: false,
    width: 900,
    height: 700,
    layout: 'fit',
    autoScroll: true,
    maximizable: true,
    maximized: true,
    defaults: {
        width: 350
    },
    isReadOnly: false,
    initComponent: function () {
        var me = this;
        me.title = (me.isReadOnly ? i18n.getKey('check') : i18n.getKey(me.editOrNew)) + i18n.getKey('subRelation');
        me.items = [
            Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.EditSubRelation', {
                    record: me.record,
                    editOrNew: me.editOrNew,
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
                    var data = me.form.getValue();
                    if (data != false) {
                        if (me.editOrNew == 'edit') {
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





