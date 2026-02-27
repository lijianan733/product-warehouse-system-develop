/**
 * Created by nan on 2020/3/12.
 */
Ext.define('CGP.mmaterialprocess.lossrate.view.BaseInfoForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    requires: ['Ext.ux.form.ErrorStrickForm'],
    alias: 'widget.baseinfoform',
    defaults: {
        allowBlank: false,
        padding: '10 25 0 25',
        width: 400
    },

    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.lossrate.controller.Controller');
        me.items = [
            {
                xtype: 'textfield',
                name: 'description',
                itemId: 'description',
                fieldLabel: i18n.getKey('description')
            },
            {
                xtype: 'numberfield',
                name: 'lossBase',
                itemId: 'lossBase',
                minValue: 0,
                decimalPrecision: 8,//8位小数
                allowDecimals: true,
                fieldLabel: i18n.getKey('lossBase')
            },
            {
                xtype: 'numberfield',
                name: 'lossRate',
                itemId: 'lossRate',
                minValue: 0,
                decimalPrecision: 8,
                allowDecimals: true,
                fieldLabel: i18n.getKey('lossRate')
            },
            {
                xtype: 'hiddenfield',
                name: 'clazz',
                itemId: 'clazz',
                value: 'com.qpp.qris.eds.domain.loss.ProcessLossDescription'
            },
            {
                xtype: 'hiddenfield',
                name: '_id',
                itemId: '_id',
                fieldLabel: i18n.getKey('_id')
            },
        ];
        me.callParent();
    }
})
