/**
 * @Description:Mbom这边单独的数量组件，不和CGP的混淆
 * @author nan
 * @date 2022/9/5
 */
Ext.define('CGP.mmaterialprocess.mbom.uxcomponent.QuantityDesc', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.quantitydesc',
    allowBlank: true,
    getErrors: function () {
        return '该配置必须完备'
    },
    defaults: {
        labelWidth: 80,
        margin: '5 0 5 50',
        width: 300,
        allowBlank: true,
        hideTrigger: true,
        disabled: true,
        hidden: true
    },
    items: [
        {
            xtype: 'combo',
            editable: false,
            disabled: false,
            hidden: false,
            name: 'clazz',
            hideTrigger: false,
            itemId: 'clazz',
            value: 'com.qpp.qris.eds.domain.quantity.LiteralQuantityDesc',
            fieldLabel: i18n.getKey('type'),
            store: {
                xtype: 'store',
                fields: ['name', 'value'],
                data: [
                    {
                        name: 'FillQuantityDesc',
                        value: 'com.qpp.qris.eds.domain.quantity.FillQuantityDesc'
                    },
                    {
                        name: 'LiteralQuantityDesc',
                        value: 'com.qpp.qris.eds.domain.quantity.LiteralQuantityDesc'
                    },
                    {
                        name: 'RatioQuantityDesc',
                        value: 'com.qpp.qris.eds.domain.quantity.RatioQuantityDesc'
                    }, {
                        name: 'NeglectedQuantityDesc',
                        value: 'com.qpp.qris.eds.domain.quantity.NeglectedQuantityDesc'
                    }
                ]
            },
            displayField: 'name',
            valueField: 'value',
            queryMode: 'local',
            listeners: {
                change: function (field, newValue, oldValue) {
                    var container = field.ownerCt;
                    var numerator = container.getComponent('numerator');
                    var denominator = container.getComponent('denominator');
                    var quantity = container.getComponent('quantity');
                    if (newValue == 'com.qpp.qris.eds.domain.quantity.RatioQuantityDesc') {
                        numerator.show();
                        numerator.setDisabled(false);
                        denominator.show();
                        denominator.setDisabled(false);
                        quantity.setDisabled(true);
                        quantity.hide();
                    } else if (newValue == 'com.qpp.qris.eds.domain.quantity.LiteralQuantityDesc') {
                        numerator.hide();
                        numerator.setDisabled(true);
                        denominator.hide();
                        denominator.setDisabled(true);
                        quantity.setDisabled(false);
                        quantity.show();
                    } else {
                        numerator.hide();
                        numerator.setDisabled(true);
                        denominator.hide();
                        denominator.setDisabled(true);
                        quantity.setDisabled(true);
                        quantity.hide();
                    }
                }
            }
        },
        {
            xtype: 'numberfield',
            itemId: 'numerator',
            name: 'numerator',
            hidden: true,
            disabled: true,
            fieldLabel: i18n.getKey('numerator')
        },
        {
            xtype: 'numberfield',
            itemId: 'denominator',
            name: 'denominator',
            hidden: true,
            disabled: true,
            fieldLabel: i18n.getKey('denominator')
        },
        {
            xtype: 'numberfield',
            itemId: 'quantity',
            name: 'quantity',
            fieldLabel: i18n.getKey('quantity') + i18n.getKey('value')
        }
    ]
})