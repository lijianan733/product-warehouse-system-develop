/**
 * Created by nan on 2019/4/23.
 */
Ext.define('CGP.mmaterialprocess.mbommapping.view.CreateContextVariablesWin', {
    extend: 'Ext.window.Window',
    modal: true,
    constrain: true,
    layout: 'fit',
    createOrEdit: null,
    record: null,
    grid: null,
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
            if (item.itemId == 'key') {
                item.hide();
            }
            item.setValue(data[item.getName()]);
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
        var form = Ext.create('Ext.ux.form.ErrorStrickForm', {
            border: false,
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
            defaults: {
                labelWidth: 60,
                width: 300,
                margin: '5 25 10 25'
            },
            items: [
                {
                    xtype: 'textfield',
                    name: 'key',
                    itemId: 'key',
                    fieldLabel: i18n.getKey('key'),
                    allowBlank: false
                },
                {
                    xtype: 'valueexfield',
                    name: 'value',
                    itemId: 'value',
                    fieldLabel: i18n.getKey('value'),
                    allowBlank: false
                }
            ]
        });
        me.form = form;
        me.bbar = [
            '->',
            {
                text: i18n.getKey('confirm'),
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
                            me.grid.store.proxy.data.push(result);
                            me.grid.store.load();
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
        me.items = [form];
        me.callParent();
    }
})
