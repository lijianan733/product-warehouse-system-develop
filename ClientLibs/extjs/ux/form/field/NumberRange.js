/**
 * Created by nan on 2019/7/1.
 */
Ext.define('Ext.ux.form.field.NumberRange', {
    extend: 'Ext.form.FieldContainer',
    alias: 'widget.numberrange',
    labelWidth: 100,
    defaults: {
        style: 'margin:0'
    },
    initComponent: function () {
        var me = this;
        me.layout = {
            type: 'table',
            columns: 2,
            tdAttrs: {
                style: 'margin:0'
            }
        };
        var totalWidth = me.width - me.labelWidth - me.labelPad;
        var labelWidth = 20;
        me.items = [{
            xtype: 'numberfield',
            name: me.name + '@min',
            minValue:me.minValue,
            width: (totalWidth - labelWidth) / 2,
            change: me.change
        }, {
            xtype: 'numberfield',
            name: me.name + '@max',
            fieldLabel: i18n.getKey('reach'),
            change: me.change,
            minValue:me.minValue,
            width: (totalWidth - labelWidth) / 2 + labelWidth,
            labelWidth: labelWidth,
            labelPad: 0
        }];

        me.callParent(arguments);
    }

})
