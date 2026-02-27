/*
* Created by nan on 2025/05/1
*/
Ext.Loader.syncRequire([
    'CGP.common.field.ProductGridCombo',
    'CGP.product_design_markup.model.ProductDesignMarkupModel'
]);
Ext.onReady(function () {
    var editPage = Ext.create('Ext.ux.ui.EditPage', {
        block: 'product_design_markup',
        gridPage: 'main.html',
        formCfg: {
            model: 'CGP.product_design_markup.model.ProductDesignMarkupModel',
            fieldDefaults: {
                allowBlank: false,
            },
            layout: {
                type: 'vbox'
            },
            items: [
                {
                    xtype: 'hiddenfield',
                    name: '_id',
                    fieldLabel: i18n.getKey('_id'),
                    itemId: '_id',
                },
                {
                    xtype: 'hiddenfield',
                    name: 'clazz',
                    fieldLabel: i18n.getKey('clazz'),
                    itemId: 'clazz',
                    value: 'com.qpp.cgp.domain.product.designmethod.DesignMethodPriceConfig'
                },
                {
                    xtype: 'productgridcombo',
                    fieldLabel: '产品',
                    name: 'product',
                    itemId: 'product',
                    valueType: 'idReference',//recordData,,id为可选的值类型
                    diyGetValue: function () {
                        var me = this;
                        return {
                            clazz: "com.qpp.cgp.domain.product.ConfigurableProduct",
                            type: "Configurable",
                            id: me.getSubmitValue()[0]
                        }
                    },
                    diySetValue: function (data) {
                        var me = this;
                        me.setInitialValue([data.id]);
                    },
                },
                {
                    xtype: 'textarea',
                    name: 'description',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description',
                },
                {
                    xtype: 'combo',
                    fieldLabel: i18n.getKey('溢价策略'),
                    itemId: 'percent',
                    name: 'percent',
                    editable: false,
                    displayField: 'display',
                    valueField: 'value',
                    value: true,
                    store: {
                        xtype: 'store',
                        fields: ['value', 'display'],
                        data: [
                            {
                                display: '百分比',
                                value: true
                            },
                            {
                                display: '固定值',
                                value: false
                            },
                        ]
                    },
                },
                {
                    xtype: 'numberfield',
                    fieldLabel: i18n.getKey('溢价数值'),
                    name: 'value',
                    itemId: 'value',
                    allowDecimals: true,
                    decimalPrecision: 2,
                    minValue: 0,
                },
                {
                    xtype: 'combo',
                    fieldLabel: i18n.getKey('设计方式'),
                    itemId: 'designMethod',
                    name: 'designMethod',
                    editable: false,
                    displayField: 'display',
                    valueField: 'value',
                    store: {
                        xtype: 'store',
                        fields: ['value', 'display'],
                        data: [
                            {
                                display: '随机卡设计',
                                value: 'RANDOM'
                            },
                            {
                                display: '固定设计',
                                value: 'FIX'
                            },
                        ]
                    },
                }
            ]
        }
    });
});