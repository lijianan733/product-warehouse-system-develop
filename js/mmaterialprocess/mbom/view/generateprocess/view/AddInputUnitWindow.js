/**
 * Created by nan on 2019/5/20.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.generateprocess.view.AddInputUnitWindow', {
    extend: 'Ext.window.Window',
    createOrEdit: 'create',
    layout: 'fit',
    itemId: 'addInputUnitWindow',
    constrain: true,
    modal: true,
    record: null,
    isReadOnly: false,
    grid: null,
    listeners: {
        afterrender: function (window) {
            if (window.record) {
                var data = window.record.raw;
                var form = window.items.items[0];
                for (var i = 0; i < form.items.items.length; i++) {
                    var item = form.items.items[i];
                    if (data[item.getName()]) {
                        item.setValue(data[item.getName()]);
                    }
                }
            }
        }
    },
    initComponent: function () {
        var me = this;
        me.title = (me.isReadOnly ? i18n.getKey('check') : i18n.getKey(me.createOrEdit)) + i18n.getKey('inputMapping');
        me.items = [
            {
                xtype: 'errorstrickform',
                padding: '10 10 5 20',
                border: false,
                width: 400,
                minHeight: 110,
                layout: {
                    type: 'vbox',
                    align: 'center',
                    pack: 'center'
                },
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
                getValues: function () {
                    var me = this;
                    var result = {};
                    for (var i = 0; i < me.items.items.length; i++) {
                        var item = me.items.items[i];
                        result[item.getName()] = item.getValue();
                    }
                    return result;
                },
                defaults: {
                    width: 350,
                    labelWidth: 50,
                    readOnly: me.isReadOnly
                },
                items: [
                    {
                        xtype: 'valueexfield',
                        name: 'material',
                        itemId: 'material',
                        fieldLabel: i18n.getKey('material'),
                        allowBlank: false,
                        commonPartFieldConfig: {
                            uxTextareaContextData: true,
                            defaultValueConfig: {
                                type: 'String',
                                clazz: 'com.qpp.cgp.value.JsonPathValue',
                                typeSetReadOnly: true,
                                clazzSetReadOnly: false

                            }
                        }
                    },
                    {
                        xtype: 'valueexfield',
                        name: 'qty',
                        itemId: 'qty',
                        fieldLabel: i18n.getKey('qty'),
                        allowBlank: false,
                        commonPartFieldConfig: {
                            uxTextareaContextData: true,
                            defaultValueConfig: {
                                type: 'Number',
                                clazz: 'com.qpp.cgp.value.ConstantValue',
                                typeSetReadOnly: true,
                                clazzSetReadOnly: false
                            }
                        }
                    },
                    {
                        xtype: 'valueexfield',
                        name: 'condition',
                        itemId: 'condition',
                        fieldLabel: i18n.getKey('condition'),
                        allowBlank: false,
                        commonPartFieldConfig: {
                            uxTextareaContextData: true,
                            defaultValueConfig: {
                                type: 'Boolean',
                                clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                                typeSetReadOnly: true,
                                clazzSetReadOnly: true
                            }
                        }
                    },
                ]
            }
        ];
        me.bbar = [
            '->',
            {
                text: i18n.getKey('ok'),
                itemId: 'okBtn',
                iconCls: 'icon_agree',
                disabled: me.isReadOnly,
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    var form = win.items.items[0];
                    if (form.isValid()) {
                        var result = form.getValues();
                        if (win.record) {
                            win.grid.store.proxy.data[win.record.index] = result;
                        } else {
                            win.grid.store.proxy.data.push(result);
                        }
                        win.grid.store.load();
                        win.close();
                    }

                }
            }, {
                text: i18n.getKey('cancel'),
                iconCls: 'icon_cancel',
                handler: function (btn) {
                    btn.ownerCt.ownerCt.close()
                }
            }
        ];
        me.callParent();

    }
})
