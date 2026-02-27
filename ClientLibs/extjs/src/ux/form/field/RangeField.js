Ext.define('Ext.ux.form.field.RangeField', {
    extend: 'Ext.form.FieldContainer',
    alias: 'widget.rangefield',

    labelWidth: 100,

    defaults: {
        style: 'margin:0'
    },

    constructor: function (config) {
        this.itemConfig = config;
        this.callParent(arguments);
    },

    initComponent: function () {
        var me = this,
            itemConfig = this.itemConfig;

        me.layout = {
            type: 'table',
            columns: 2,
            tdAttrs: {
                style: 'margin:0'
            }
        };

        var totalWidth = me.width - me.labelWidth - me.labelPad;

        var labelWidth = 40;
        delete itemConfig.id;
        delete itemConfig.itemId;
        delete itemConfig.style;
        var beginItem = Ext.apply(Ext.clone(itemConfig), {
            name: me.name + '@from',
            width: (totalWidth - labelWidth) / 2,
            xtype: me.itemXType,
            labelWidth: 0,
            fieldLabel: '',
            itemId: 'start'
        });

        var endItem = Ext.apply(Ext.clone(itemConfig), {
            name: me.name + '@to',
            fieldLabel: i18n.getKey('reach'),
            width: (totalWidth - labelWidth) / 2 + labelWidth,
            labelWidth: labelWidth,
            labelPad: 0,
            xtype: me.itemXType,
            itemId: 'end'
        });

        me.items = [beginItem, endItem];
        me.callParent(arguments);

        //添加约束 start值小于等于end值
        me.startItem = me.getComponent('start');
        me.endItem = me.getComponent('end');

    },

    getValue: function () {
        var me = this;
        var value = {};
        var start = me.startItem.getValue();
        var end = me.endItem.getValue();
        if (Ext.isEmpty(start) && Ext.isEmpty(end)) {
            return null;
        }

        value = {
            start: start,
            end: end
        };
        if (me.itemXType == 'datefield') {
            value =(Ext.isEmpty(start) ? '' : '' + start.getTime()) + ',' +(Ext.isEmpty(end) ? '' : '' + end.getTime());
        }

        return value;
    }

})