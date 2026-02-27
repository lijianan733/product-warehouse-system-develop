Ext.syncRequire(['CGP.mmaterialprocess.mbom.viewreadonly.information.views.UxFieldContainer']);
Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.newbomitem.BomItemRange', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    defaultType: 'textfield',
    defaults: {
        width: 350,
        labelAlign: 'left',
        labelWidth: 50,
        margin: '5 5 5 5'
    },
    itemId: 'bomItemRange',
    isValid: function () {
        this.msgPanel.hide();
        var isValid = true;
        var errors = {};
        this.items.items.forEach(function (f) {
            if (!f.isValid()) {
                errors[f.getFieldLabel()] = f.getErrors();
                isValid = false;
            }
        });
        this.showErrors(errors);
        return isValid;
    },
    initComponent: function () {
        var me = this;
        me.data = {};
       /* var min = Ext.create('CGP.mmaterialprocess.mbom.uxcomponent.ButtonField', {
            fieldLabel: i18n.getKey('min'),
            itemId: 'min',
            layout: 'hbox',
            name: 'min',
            padding: '10 10 5 10',
            allowBlank: false,
            value: me.data.min
        });
        var max = Ext.create('CGP.mmaterialprocess.mbom.uxcomponent.ButtonField', {
            fieldLabel: i18n.getKey('max'),
            itemId: 'max',
            layout: 'hbox',
            padding: '10 10 5 10',
            name: 'max',
            allowBlank: false,
            value: me.data.max
        });
        var step = Ext.create('CGP.mmaterialprocess.mbom.uxcomponent.ButtonField', {
            fieldLabel: i18n.getKey('step'),
            itemId: 'step',
            layout: 'hbox',
            name: 'step',
            allowBlank: true,
            padding: '10 10 5 10',
            value: me.data.step
        });
        var interval = Ext.create('CGP.mmaterialprocess.mbom.uxcomponent.ButtonField', {
            fieldLabel: i18n.getKey('interval'),
            itemId: 'interval',
            layout: 'hbox',
            name: 'interval',
            allowBlank: true,
            padding: '10 10 5 10',
            value: me.data.interval
        });*/

        var min = Ext.create('CGP.common.valueExV3.ValueExField',  {
            fieldLabel: i18n.getKey('min'),
            itemId: 'min',
            layout: 'hbox',
            name: 'min',
            value: me.data.min,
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
        });
        var max = Ext.create('CGP.common.valueExV3.ValueExField',  {
            fieldLabel: i18n.getKey('max'),
            itemId: 'max',
            layout: 'hbox',
            name: 'max',
            value: me.data.max,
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
        });
        var step = Ext.create('CGP.common.valueExV3.ValueExField',  {
            fieldLabel: i18n.getKey('step'),
            itemId: 'step',
            layout: 'hbox',
            name: 'step',
            value: me.data.step,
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
        });
        var interval = Ext.create('CGP.common.valueExV3.ValueExField',  {
            fieldLabel: i18n.getKey('interval'),
            itemId: 'interval',
            layout: 'hbox',
            name: 'interval',
            value: me.data.interval,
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
        });
        var expressionEngine = {
            xtype: 'textfield',
            hidden: true,
            padding: '10 10 5 10',
            allowBlank: true,
            name: 'expressionEngine',
            value: 'JavaScript'
        };
        var clazz = {
            xtype: 'textfield',
            hidden: true,
            allowBlank: true,
            name: 'clazz',
            padding: '10 10 5 10',
            value: 'com.qpp.cgp.expression.RangeExpression'
        };


        me.items = [min, max, step, interval, expressionEngine, clazz];
        me.listeners = {
            afterrender: function () {

            }
        };

        me.title = i18n.getKey('bomItemRange');

        me.callParent(arguments);

    },
    getValue: function () {
        var me = this;
        Ext.Array.each(me.items.items, function (item) {
            if (!Ext.Object.isEmpty(item.getValue())) {
                me.data[item.name] = item.getValue();
            }
        });
        return me.data;
    },
    refreshData: function (data) {
        var me = this;
        me.data = data.bomItemRange;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            var name = item.getName();
            if (me.data[name]) {
                item.setValue(me.data[name]);
            }
        }
    }


});
