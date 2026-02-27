/**
 * Created by nan on 2020/3/10.
 */
Ext.onReady(function () {

    var page = Ext.widget({
        block: 'mmaterialprocess/roundingpointtype',
        xtype: 'uxeditpage',
        gridPage: 'main.html',
        formCfg: {
            model: 'CGP.mmaterialprocess.roundingpointtype.model.RoundingPointTypeModel',
            remoteCfg: false,
            items: [{
                name: 'name',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('name'),
                itemId: 'name',
                allowBlank: false
            }, {
                name: 'description',
                xtype: 'textfield',
                allowBlank: false,
                enforceMaxLength: true,
                fieldLabel: i18n.getKey('description'),
                itemId: 'description'
            }, {
                name: 'clazz',
                xtype: 'combo',
                allowBlank: false,
                editable: false,
                fieldLabel: i18n.getKey('type'),
                itemId: 'clazz',
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        'value', 'display'
                    ],
                    data: [
                        {
                            display: 'ImpressionPoint',
                            value: 'com.qpp.qris.eds.domain.round.ImpressionPoint'
                        },
                        {
                            display: 'OrderItemPoint',
                            value: 'com.qpp.qris.eds.domain.round.OrderItemPoint'
                        }, {
                            display: 'ProductPoint',
                            value: 'com.qpp.qris.eds.domain.round.ProductPoint'
                        }
                    ]
                }),
                valueField: 'value',
                displayField: 'display'
            }]
        },
    })
})
