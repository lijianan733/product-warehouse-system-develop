Ext.syncRequire(['CGP.mmaterialprocess.mbom.viewreadonly.information.views.UxFieldContainer']);
Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.information.views.editbomitem.BomItemRange', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    padding: 30,
    defaultType: 'textfield',
    defaults: {
        width: 350,
        labelAlign: 'left',
        labelWidth: 50,
        margin: '5 5 5 5'
    },
    itemId: 'bomItemRange',
    initComponent: function () {
        var me = this;
        me.data = {};
        var min = Ext.create('CGP.common.valueExV3.ValueExField', {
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
        var max = Ext.create('CGP.common.valueExV3.ValueExField', {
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
        var step = Ext.create('CGP.common.valueExV3.ValueExField', {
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
        var interval = Ext.create('CGP.common.valueExV3.ValueExField', {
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

        /*      var min = Ext.create('CGP.mmaterialprocess.mbom.uxcomponent.ButtonField', {
                  fieldLabel: i18n.getKey('min'),
                  itemId: 'min',
                  layout: 'hbox',
                  name: 'min',
                  value: me.data.min
              });
              var max = Ext.create('CGP.mmaterialprocess.mbom.uxcomponent.ButtonField', {
                  fieldLabel: i18n.getKey('max'),
                  itemId: 'max',
                  layout: 'hbox',
                  name: 'max',
                  value: me.data.max
              });
              var step = Ext.create('CGP.mmaterialprocess.mbom.uxcomponent.ButtonField', {
                  fieldLabel: i18n.getKey('step'),
                  itemId: 'step',
                  layout: 'hbox',
                  name: 'step',
                  value: me.data.step
              });
              var interval = Ext.create('CGP.mmaterialprocess.mbom.uxcomponent.ButtonField', {
                  fieldLabel: i18n.getKey('interval'),
                  itemId: 'interval',
                  layout: 'hbox',
                  name: 'interval',
                  value: me.data.interval
              });*/
        var expressionEngine = {
            xtype: 'textfield',
            hidden: true,
            name: 'expressionEngine',
            value: 'JavaScript'
        };
        var clazz = {
            xtype: 'textfield',
            hidden: true,
            name: 'clazz',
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
    }


});
