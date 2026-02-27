/**
 * @Description:
 * @author nan
 * @date 2023/11/23
 */
Ext.Loader.syncRequire([
    'CGP.common.valueExV3.ValueExField'
])
Ext.define('CGP.pcspreprocesscommonsource.view.DynamicSizePathSourceFrom', {
    extend: 'CGP.pcspreprocesscommonsource.view.SubEditForm',
    defaults: {
        padding: '10 25 5 25',
        width: 450,
        labelAlign: 'left',
        labelWidth: 120
    },
    isValidForItems: true,
    useForEach: true,
    initComponent: function () {
        var me = this;
        me.items = [
            {
                name: 'clazz',
                itemId: 'clazz',
                xtype: 'textfield',
                hidden: true,
                allowBlank: false,
                value: 'com.qpp.cgp.domain.pcspreprocess.operatorconfig.DynamicSizePathSourceConfig'
            },
            {
                xtype: 'textarea',
                name: 'description',
                itemId: 'description',
                fieldLabel: i18n.getKey('description')
            },
            {
                name: 'dpi',
                xtype: 'combo',
                itemId: 'dpi',
                fieldLabel: 'dpi',
                store: Ext.create("Ext.data.Store", {
                    fields: [
                        {name: 'value', type: 'string'}
                    ],
                    data: [
                        {value: 72},
                        {value: 100},
                        {value: 300}
                    ]
                }),
                valueField: 'value',
                displayField: 'value',
                value: 72,
                editable: true,
                allowBlank: false
            },
            {
                xtype: 'valueexfield',
                name: 'templateName',
                itemId: 'templateName',
                isFormField: true,
                fieldLabel: i18n.getKey('templateName'),
                commonPartFieldConfig: {
                    defaultValueConfig: {
                        type: 'String',
                        clazz: 'com.qpp.cgp.value.ConstantValue',
                        typeSetReadOnly: true,
                        clazzSetReadOnly: false
                    }
                }
            },
            {
                xtype: 'valueexfield',
                name: 'layer',
                itemId: 'layer',
                isFormField: true,
                fieldLabel: i18n.getKey('layer'),
                commonPartFieldConfig: {
                    defaultValueConfig: {
                        type: 'String',
                        typeSetReadOnly: true,
                    }
                },
                value: {
                    "clazz": "com.qpp.cgp.value.ConstantValue",
                    "type": "String",
                    "constraints": [],
                    "value": "123",
                }
            }
        ];
        me.callParent();
    }
})