/**
 * Created by nan on 2019/3/21.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.mbidecision.view.MBINodeForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.mbinodeform',
    title: i18n.getKey('MBINodeForm'),
    defaults: {
        padding: '10 10 7 10',
        width: 600
    },
    clazzStore: null,
    clazz: null,
    isValid: function () {
        this.msgPanel.hide();
        errors = {};
        var isValid = true;
        this.items.items.forEach(function (f) {
            if (f.xtype == 'uxfieldcontainer') {
                if (!f.isValid()) {
                    isValid = false;
                    errors[f.getFieldLabel()] = '不允许为空';
                }
            } else {
                if (!f.isValid()) {
                    isValid = false;
                    errors[f.getFieldLabel()] = f.getErrors();
                }
            }

        });
        isValid ? null : this.showErrors(errors);
        return isValid;
    },
    /*    isValid: function () {
            var me = this;
            this.msgPanel.hide();
            var errors = {};
            var isValid = true;
            var result = me.getFormValue();
            if (result.left.length == 0) {
                errors.leftSkuAttribute = '不予许为空';
                isValid = false;
            }
            if (result.right.length == 0) {
                errors.rightSkuAttribute = '不予许为空';
                isValid = false;
            }
            if (isValid == false) {
                this.showErrors(errors);
            }
            return isValid;
        },*/
    setValue: function (data) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i]
            if (item.xtype == 'uxfieldcontainer') {
                if (data && data['condition']) {
                    item.setValue(data['condition']);
                } else {
                    item.setValue(null)
                }
            } else if (item.getName() == 'clazz') {
                if (data && data[item.getName()]) {
                    item.setValue(data[item.getName()]);
                    item.setReadOnly(true);
                } else {
                    item.reset();
                }
            } else {
                if (data && data[item.getName()]) {
                    item.setValue(data[item.getName()]);
                } else {
                    item.reset();
                }
            }
        }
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
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'combo',
                fieldLabel: i18n.getKey('type'),
                name: 'clazz',
                allowBlank: false,
                itemId: 'clazz',
                value: me.clazz,
                readOnly: me.clazz,
                editable: false,
                displayField: 'display',
                valueField: 'value',
                store: me.clazzStore || Ext.create('Ext.data.Store', {
                    fields: ['display', 'value'],
                    data: [
                        {
                            display: 'MBINode',
                            value: 'com.qpp.qris.eds.domain.decisionNode.MBINode'
                        },
                        {
                            display: 'MBomItem',
                            value: 'com.qpp.qris.eds.domain.bomitem.MBomItem'

                        }, {
                            display: 'MBICondition',
                            value: 'com.qpp.qris.eds.domain.decisionNode.MBICondition'
                        }
                    ]
                })
            },
            {
                xtype: 'textfield',
                fieldLabel: i18n.getKey('description'),
                allowBlank: false,
                name: 'description',
                itemId: 'description'
            },
            {
                xtype: 'combo',
                fieldLabel: i18n.getKey('reason'),
                allowBlank: false,
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        {
                            name: 'name'
                        }, {
                            name: 'value'
                        }
                    ],
                    data: [
                        {
                            name: 'USER',
                            value: 'USER'
                        }, {
                            name: 'MANUFACTURE',
                            value: 'MANUFACTURE'
                        }
                    ]
                }),
                editable: false,
                displayField: 'name',
                valueField: 'value',
                name: 'reason',
                itemId: 'reason'
            }, {
                xtype: 'uxfieldcontainer',
                layout: 'hbox',
                labelAlign: 'left',
                defaults: {},
                allowBlank: false,
                name: 'condition',
                itemId: 'condition',
                fieldLabel: i18n.getKey('condition'),
                isValid: function () {
                    var me = this;
                    if (me.getValue()) {
                        return true;
                    } else {
                        return false;
                    }

                },
                getValue: function () {
                    var me = this;
                    return me.getComponent('diyConditionExpression').getValue();
                },
                setValue: function (value) {
                    var me = this;
                    me.getComponent('diyConditionExpression').setValue(value);
                },
                items: [
                    {
                        xtype: 'button',
                        value: null,
                        getValue: function () {
                            var me = this;
                            return me.value;
                        },
                        setValue: function (value) {
                            var me = this;
                            me.value = value;
                        },
                        itemId: 'diyConditionExpression',
                        text: i18n.getKey('compile'),
                        flex: 4,
                        handler: function (button) {
                            var valueEx = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.valueExV3.GroupGridTab', {
                                itemId: 'diyConditionExpressionWindow',
                                commonPartFieldConfig: {
                                    isCanUseTemplate: true,
                                    defaultValueConfig: {
                                        type: 'Boolean',
                                        clazz: 'com.qpp.cgp.value.ExpressionValueEx'
                                    }
                                },
                                listeners: {
                                    'afterrender': function (view) {
                                        if (button.value) {
                                            view.getGridPanel().setValue(button.value.constraints);
                                            view.getFormPanel().setValue(button.value);
                                        } else {
                                            view.getGridPanel().setValue({});
                                        }
                                    }
                                }
                            });
                            var win = Ext.create('Ext.window.Window', {
                                modal: true,
                                constrain: true,
                                maximizable: true,
                                layout: 'fit',
                                width: '60%',
                                height: '70%',
                                title: i18n.getKey('compile'),
                                items: [valueEx],
                                bbar: [
                                    '->',
                                    {
                                        xtype: 'button',
                                        text: i18n.getKey('confirm'),
                                        iconCls: 'icon_agree',
                                        handler: function (btn) {
                                            var formPanel = btn.ownerCt.ownerCt.getComponent('diyConditionExpressionWindow').getFormPanel();
                                            var gridPanelValue = btn.ownerCt.ownerCt.getComponent('diyConditionExpressionWindow').getGridPanelValue();
                                            var formPanelValue = btn.ownerCt.ownerCt.getComponent('diyConditionExpressionWindow').getFormPanelValue();
                                            formPanelValue.constraints = gridPanelValue;
                                            if (!formPanel.isValid()) {
                                                return
                                            } else {
                                                if (formPanelValue.clazz == 'com.qpp.cgp.value.ExpressionValueEx' && Ext.isEmpty(formPanelValue.expression)) {
                                                    Ext.Msg.alert(i18n.getKey('prompt'), '基本信息中的表达式不能为空！')
                                                } else {
                                                    button.value = formPanelValue;
                                                    win.close();
                                                }
                                            }
                                        }
                                    },
                                    {
                                        xtype: 'button',
                                        text: i18n.getKey('cancel'),
                                        iconCls: 'icon_cancel',
                                        handler: function (btn) {
                                            win.close();
                                        }
                                    }
                                ]
                            });
                            win.show();

                        }
                    }
                ]
            }];
        me.callParent();
    },
    refreshData: function (data) {
        var me = this;
        me.setValue(data);
    }
})
