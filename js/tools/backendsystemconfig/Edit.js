Ext.Loader.syncRequire([
    'CGP.tools.backendsystemconfig.model.ParameterModel'
])
Ext.onReady(function () {
    var page = Ext.widget({
        xtype: 'uxeditpage',
        gridPage: 'main.html',
        block: 'tools/backendsystemconfig',
        formCfg: {
            layout: 'vbox',
            model: 'CGP.tools.backendsystemconfig.model.ParameterModel',
            items: [
                {
                    name: '_id',
                    xtype: 'hiddenfield',
                    itemId: '_id',
                    allowBlank: true,
                },
                {
                    name: 'clazz',
                    xtype: 'hiddenfield',
                    itemId: 'clazz',
                    value: 'com.qpp.cgp.domain.common.config.CommonProperties',
                    allowBlank: true,
                },
                {
                    xtype: 'textarea',
                    name: 'key',
                    itemId: 'key',
                    fieldLabel: 'key',
                    grow: true,
                    allowBlank: false

                },
                {
                    xtype: 'textarea',
                    name: 'value',
                    itemId: 'value',
                    fieldLabel: 'value',
                    grow: true,
                    allowBlank: false

                },
                {
                    xtype: 'combo',
                    name: 'applicationMode',
                    itemId: 'applicationMode',
                    fieldLabel: '状态',
                    editable: false,
                    allowBlank: false,
                    valueField: 'value',
                    displayField: 'display',
                    store: {
                        xtype: 'store',
                        fields: [
                            'value', 'display'
                        ],
                        data: [
                            {
                                value: 'Stage',
                                display: 'Stage'
                            },
                            {
                                value: 'Production',
                                display: 'Production'
                            }
                        ]
                    }
                }
            ]
        },
        listeners: {}
    });
});
