//Ext.syncRequire(['CGP.mmaterialprocess.mbommapping.view.ValueExField']);
Ext.define('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.CreateContextVariablesWin', {
    extend: 'Ext.window.Window',
    modal: true,
    constrain: true,
    layout: 'fit',
    createOrEdit: null,
    record: null,
    grid: null,
    isReadOnly: false,
    getValue: function () {
        var me = this;
        var result = {};
        var form = me.items.items[0];
        for (var i = 0; i < form.items.items.length; i++) {
            var item = form.items.items[i];
            result[item.getName()] = item.getValue();
        }
        return result;
    },
    setValue: function (data) {
        var me = this;
        var form = me.items.items[0];
        for (var i = 0; i < form.items.items.length; i++) {
            var item = form.items.items[i];
            item.setValue(data.mapping[item.getName()]);
        }
    },
    listeners: {
        'afterrender': function (view) {
            if (view.record) {
                view.setValue(view.record.getData());
            }
        }
    },
    initComponent: function () {
        var me = this;
        me.createOrEdit = me.lastStepWin ? 'create' : 'edit';//有上一步的窗口，即为新建
        me.title = i18n.getKey(me.createOrEdit) + i18n.getKey('contextVariables');
        var value = Ext.widget('valueexfield',);
        var key = Ext.widget('textfield',);
        var form = Ext.create('Ext.ux.form.ErrorStrickForm', {
            border: false,
            width: 400,
            minHeight: 100,
            isValid: function () {
                this.msgPanel.hide();
                var errors = {};
                var isValid = true;
                this.items.items.forEach(function (f) {
                    if (!f.isValid()) {
                        isValid = false;
                        if (Ext.isObject(f.getErrors())) {
                            Ext.Object.merge(errors, f.getErrors());
                        } else {
                            errors[f.getFieldLabel()] = f.getErrors();
                        }
                    }
                });
                isValid ? null : this.showErrors(errors);
                return isValid;
            },
            layout: {
                type: 'vbox',
                align: 'center',
                pack: 'center'
            },
            defaults: {
                width: 300,
                allowBlank: false,
                readOnly: me.isReadOnly,
            },
            items: [
                {
                    name: 'value',
                    itemId: 'value',
                    xtype: 'valueexfield',
                    fieldLabel: i18n.getKey('value'),
                },
                {
                    name: 'key',
                    itemId: 'key',
                    fieldLabel: i18n.getKey('key'),
                }
            ]
        });
        me.form = form;
        me.bbar = [
            '->',
            {
                text: i18n.getKey('confirm'),
                disabled: me.isReadOnly,
                iconCls: 'icon_agree',
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    var form = win.items.items[0];
                    if (form.isValid()) {
                        var result = win.getValue();
                        if (win.record) {
                            for (var i in result) {
                                win.record.set(i, result[i]);
                            }

                        } else {
                            var record = new me.grid.store.model(result);
                            me.grid.store.add(record);
                        }
                        if (win.lastStepWin) {
                            win.lastStepWin.close();
                        }
                        win.close();
                    }
                }
            },
            {
                text: i18n.getKey('cancel'),
                iconCls: 'icon_cancel',
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    win.close();
                }
            }
        ];
        form.add([key, value]);
        me.items = [form];
        me.callParent();
    }
})
