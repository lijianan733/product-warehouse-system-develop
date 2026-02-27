/**
 * @author xiu
 * @date 2024/4/24
 */
Ext.define('Ext.ux.form.field.MinMaxField', {
    extend: 'Ext.form.FieldContainer',
    alias: 'widget.minmaxfield',
    layout: 'hbox',
    fieldLabel: i18n.getKey('数量范围'),
    isEnable: true,
    minConfig: null,
    maxConfig: null,
    initComponent: function () {
        var me = this;

        me.items = [
            {
                xtype: 'displayfield',
                width: 105,
                fieldLabel: me.fieldLabel,
                allowBlank: false,
            },
            Ext.Object.merge({
                xtype: 'numberfield',
                name: 'min',
                itemId: 'min',
                width: 100,
                minValue: 0,
                emptyText: '最小值',
                allowBlank: false,
                listeners: {
                    change: function (field, value) {
                        var container = field.ownerCt,
                            max = container.getComponent('max');

                        max.setDisabled(!value);
                        if (me.isEnable) {
                            max.setMinValue(value + 1);
                        }
                    }
                }
            }, me.minConfig),
            {
                xtype: 'displayfield',
                width: 15,
                margin: '0 5 0 5',
                itemId: 'mediateText',
                value: '~',
                diySetValue:function (){
                    var me = this;
                    me.setValue('~');
                }
            },
            Ext.Object.merge({
                xtype: 'numberfield',
                name: 'max',
                itemId: 'max',
                width: 100,
                disabled: true,
                emptyText: '最大值',
                allowBlank: false,
            }, me.maxConfig),
        ]

        me.callParent(arguments);
    },
    getName: function () {
        return this.name;
    },
    isValid: function () {
        const me = this,
            min = me.getComponent('min'),
            max = me.getComponent('max');

        return min.isValid() && max.isValid();
    },
    validate: function () {
        const me = this;
        return me.isValid();
    },
    getFieldLabel: function () {
        const me = this;
        return me.title;
    },
    getErrors: function () {
        return '不允许为空';
    },
    clearInfo: function () {
        const me = this;
        me.removeAll();
    },
    setValue: function (data) {
        if (data) {
            const me = this,
                items = me.items.items;

            items.forEach(item => {
                var {name} = item;
                if (name) {
                    item.diySetValue ? item.diySetValue(data[name]) : item.setValue(data[name]);
                }
            })
        }
    },
    getValue: function () {
        const me = this,
            result = {},
            items = me.items.items;

        items.forEach(item => {
            var {name} = item;
            if (name) {
                result[name] = item.diyGetValue ? item.diyGetValue() : item.getValue();
            }
        })
        return result;
    },
})