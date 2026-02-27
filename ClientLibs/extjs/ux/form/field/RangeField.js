Ext.define('Ext.ux.form.field.RangeField', {
    extend: 'Ext.form.FieldContainer',
    alias: 'widget.rangefield',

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
        var labelWidth = 40;
        var itemType = me.itemtype;
        me.items = [{
            xtype:itemtype,
            name: me.name + '@from',
            width: (totalWidth - labelWidth) / 2,
            format: system.config.dateFormat
        }, {
            xtype: 'datefield',
            name: me.name + '@to',
            fieldLabel: i18n.getKey('reach'),
            width: (totalWidth - labelWidth) / 2 + labelWidth,
            labelWidth: labelWidth,
            labelPad: 0,
            format: system.config.dateFormat
        }];

        me.callParent(arguments);
    }

})