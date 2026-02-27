/**
 * Created by nan on 2019/4/23.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.preprocess.mmttoumuconfig.view.CreateContextVariablesWin', {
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
    initComponent: function () {
        var me = this;
        me.title = (me.isReadOnly ? i18n.getKey('check') : i18n.getKey(me.createOrEdit)) + i18n.getKey('contextVariables');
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
                labelWidth: 50,
                allowBlank: false,
                readOnly: me.isReadOnly
            },
            items: [
                {
                    name: 'key',
                    itemId: 'key',
                    xtype: 'textfield',
                    value: me.record ? me.record.get('key') : null,
                    fieldLabel: i18n.getKey('key')
                },
                {
                    name: 'value',
                    itemId: 'value',
                    xtype: 'valueexfield',
                    value: me.record ? me.record.get('value') : null,
                    fieldLabel: i18n.getKey('value')
                },
                {
                    name: 'description',
                    itemId: 'description',
                    xtype: 'textfield',
                    value: me.record ? me.record.get('description') : null,
                    fieldLabel: i18n.getKey('description')
                }
            ]
        });
        me.form = form;
        me.bbar = [
            '->',
            {
                text: i18n.getKey('confirm'),
                iconCls: 'icon_agree',
                disabled: me.isReadOnly,
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    var form = win.items.items[0];
                    if (form.isValid()) {
                        var result = win.getValue();
                        result.clazz = 'com.qpp.qris.prepss.domain.mapping.KeyValuePair';
                        if (win.record) {
                            for (var i in result) {
                                win.record.set(i, result[i]);
                            }

                        } else {
                            me.grid.store.add(result);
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
