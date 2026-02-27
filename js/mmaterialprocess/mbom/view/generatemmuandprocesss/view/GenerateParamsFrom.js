/**
 * Created by nan on 2019/5/25.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.generatemmuandprocesss.view.GenerateParamsFrom', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    itemId: 'generateParamsFrom',
    layout: {
        type: 'table',
        columns: 2
    },
    autoScroll: true,
    getValue: function () {
        var me = this;
        return {env: me.getValues()};
    },
    defaults: {
        padding: '10 10 10 10'
    },
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('生产参数');
        me.items = [
            {
                xtype: 'fieldset',
                flex: 1,
                title: '<font color="green">' + i18n.getKey('订单') + '</font>',
                defaultType: 'checkbox', // each item will be a checkbox
                layout: 'anchor',
                border: false,
                height: 100,
                defaults: {
                    hideEmptyLabel: false,
                    padding: '10 10 10 25'
                },
                items: [{
                    name: 'orderQty',
                    itemId: 'orderQty',
                    xtype: 'numberfield',
                    msgTarget: 'side',
                    allowBlank: false,
                    fieldLabel: i18n.getKey('订单数量'),
                    hideTrigger: true
                }]
            },

            {
                xtype: 'fieldset',
                flex: 1,
                height: 100,
                title: '<font color="green">' + i18n.getKey('油墨') + '</font>',
                defaultType: 'checkbox', // each item will be a checkbox
                layout: 'anchor',
                border: false,
                defaults: {
                    hideEmptyLabel: false,
                    padding: '10 10 10 25'
                },
                items: [{
                    xtype: 'checkboxgroup',
                    width: 300,
                    fieldLabel: '正面油墨',
                    columns: 2,
                    allowBlank: false,
                    msgTarget: 'side',
                    vertical: true,
                    items: [
                        {boxLabel: 'Blue', name: 'Ink_Front', inputValue: 'CM-10-FD3502-C'},
                        {boxLabel: 'Red', name: 'Ink_Front', inputValue: 'CM-10-FD3402-M'},
                        {boxLabel: 'Yellow', name: 'Ink_Front', inputValue: 'CM-10-FD3302-Y'},
                        {boxLabel: 'Black', name: 'Ink_Front', inputValue: 'CM-10-FD3102-K'}
                    ]
                }]
            },
            /*{
                xtype: 'fieldset',
                flex: 1,
                title: '<font color="green">' + i18n.getKey('纸张') + '</font>',
                defaultType: 'checkbox', // each item will be a checkbox
                layout: 'anchor',
                border: false,
                defaults: {
                    hideEmptyLabel: false,
                    padding: '10 10 10 25'
                },
                items: [{
                    xtype: 'numberfield',
                    hideTrigger: true,
                    name: 'Paper_Length',
                    msgTarget: 'side',
                    fieldLabel: '纸张长度',
                    allowBlank: false
                }, {
                    xtype: 'numberfield',
                    allowBlank: false,
                    hideTrigger: true,
                    name: 'Paper_Width',
                    msgTarget: 'side',
                    fieldLabel: '纸张宽度'
                }]
            },*/

            {
                xtype: 'fieldset',
                flex: 1,
                title: '<font color="green">' + i18n.getKey('UV油(SPOT_UV)') + '</font>',
                defaultType: 'checkbox', // each item will be a checkbox
                layout: 'anchor',
                border: false,
                defaults: {
                    hideEmptyLabel: false,
                    padding: '10 10 10 25'
                },
                items: [{
                    xtype: 'numberfield',
                    hideTrigger: true,
                    name: 'SPOT_UV_Length',
                    //allowBlank: false,
                    msgTarget: 'side',
                    fieldLabel: 'UV工艺面积长'
                }, {
                    xtype: 'numberfield',
                    //allowBlank: false,
                    hideTrigger: true,
                    msgTarget: 'side',
                    name: 'SPOT_UV_Width',
                    fieldLabel: 'UV工艺面积宽'
                }]
            },
            {
                xtype: 'fieldset',
                flex: 1,
                title: '<font color="green">' + i18n.getKey('烫金料(FOIL)') + '</font>',
                defaultType: 'checkbox', // each item will be a checkbox
                layout: 'anchor',
                border: false,
                defaults: {
                    hideEmptyLabel: false,
                    padding: '10 10 10 25'
                },
                items: [{
                    xtype: 'numberfield',
                    hideTrigger: true,
                    msgTarget: 'side',
                    //allowBlank: false,
                    name: 'FOIL_Length',
                    fieldLabel: '烫金工艺面积长'
                }, {
                    xtype: 'numberfield',
                    //allowBlank: false,
                    msgTarget: 'side',
                    hideTrigger: true,
                    name: 'FOIL_Width',
                    fieldLabel: '烫金工艺面积宽'
                }]
            },
            {
                xtype: 'fieldset',
                flex: 1,
                title: '<font color="green">' + i18n.getKey('珠光粉(SPOT_UV)') + '</font>',
                defaultType: 'checkbox', // each item will be a checkbox
                layout: 'anchor',
                border: false,
                defaults: {
                    hideEmptyLabel: false,
                    padding: '10 10 10 25'
                },
                items: [{
                    xtype: 'numberfield',
                    hideTrigger: true,
                    msgTarget: 'side',
                    //allowBlank: false,
                    name: 'IRIDESCENT_Length',
                    fieldLabel: '珠光粉工艺面积长'
                }, {
                    xtype: 'numberfield',
                    //allowBlank: false,
                    hideTrigger: true,
                    msgTarget: 'side',
                    name: 'IRIDESCENT_Width',
                    fieldLabel: '珠光粉工艺面积宽'
                }]
            }
        ]
        me.callParent(arguments);
    }

})
