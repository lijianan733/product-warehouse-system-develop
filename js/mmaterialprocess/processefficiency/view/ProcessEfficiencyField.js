/**
 * Created by nan on 2021/11/26
 * 效率值组件
 */
Ext.define('CGP.mmaterialprocess.processefficiency.view.ProcessEfficiencyField', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.processefficiencyfield',
    labelAlign: 'left',
    fieldLabel: i18n.getKey('processRate'),
    defaults: {
        flex: 1,
        allowBlank: false,
        value: 1,
        minValue: 0,
        margin: '5 25 5 0'
    },
    allowBlank: false,
    layout: {
        type: 'table',
        columns: 2
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'uxfieldcontainer',
                name: 'processRate',
                itemId: 'processRate2',
                fieldLabel: i18n.getKey('processRate'),
                layout: 'hbox',
                defaults: {
                    allowBlank: false
                },
                items: [
                    {
                        xtype: 'textfield',
                        itemId: 'value',
                        name: 'value',
                        flex: 1,
                        margin: '0 5 0 0',
                    },
                    {
                        xtype: 'combo',
                        itemId: 'unit',
                        name: 'unit',
                        editable: true,
                        flex: 1,
                        displayField: 'display',
                        valueField: 'value',
                        margin: '0 0 0 0',
                        store: {
                            xtype: 'store',
                            fields: ['value', 'display'],
                            data: [{
                                value: '石/小时',
                                display: '石/小时'
                            }]
                        },
                    },
                ]
            },
            {
                xtype: 'numberfield',
                name: 'revisionTime',
                itemId: 'revisionTime',
                fieldLabel: i18n.getKey('校版时间(秒)'),
            },
            {
                xtype: 'numberfield',
                name: 'postTime',
                itemId: 'postTime',
                fieldLabel: i18n.getKey('后置时间(秒)'),
            }, {
                xtype: 'numberfield',
                name: 'machineSizeRatio',
                itemId: 'machineSizeRatio',
                fieldLabel: i18n.getKey('机器尺寸比率系数'),
            }, {
                xtype: 'numberfield',
                name: 'paperThicknessRatio',
                itemId: 'paperThicknessRatio',
                fieldLabel: i18n.getKey('纸张厚度比率系数'),
            }, {
                xtype: 'numberfield',
                name: 'productTypeRatio',
                itemId: 'productTypeRatio',
                fieldLabel: i18n.getKey('产品类型比率系数'),
            },
            {
                xtype: 'numberfield',
                name: 'inlineOilRatio',
                itemId: 'inlineOilRatio',
                fieldLabel: i18n.getKey('连油类型比率系数'),
            }
        ];
        me.callParent();
    }
})