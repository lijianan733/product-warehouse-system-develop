Ext.define('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.BaseInfo', {
    extend: 'Ext.form.Panel',
    alias: 'widget.infodetail',
    padding: 30,
    defaultType: 'textfield',
    defaults: {
        width: 450,
        labelAlign: 'left',
        labelWidth: 100
    },
    itemId: 'baseInfo',
    isReadOnly: false,
    initComponent: function () {
        var me = this;
        me.defaults.readOnly = me.isReadOnly;
        var expressionStore = Ext.create('Ext.data.Store', {
            autoSync: true,
            id: JSGetUUID(),//唯一标识
            fields: [
                {name: 'clazz', type: 'string'},
                {name: 'expression', type: 'string'},
                {name: 'expressionEngine', type: 'string', defaultValue: 'JavaScript'},
                {name: 'inputs', type: 'array'},
                {name: 'resultType', type: 'string'},
                {name: 'promptTemplate', type: 'string'},
                {name: 'min', type: 'object', defaultValue: undefined},
                {name: 'max', type: 'object', defaultValue: undefined},
                {name: 'regexTemplate', type: 'object', defaultValue: undefined}
            ],
            data: []
        });
        me.items = [
            {
                fieldLabel: i18n.getKey('id'),
                name: '_id',
                hidden: true,
                fieldStyle: 'background-color:silver',
                itemId: 'id',
                readOnly: true
            },
            {
                name: "version",
                xtype: "textfield",
                fieldStyle: 'background-color:silver',
                readOnly: true,
                id: 'version',
                fieldLabel: i18n.getKey('configVersion'),
                itemId: 'configVersion'
            },
            {
                fieldLabel: i18n.getKey('produce') + i18n.getKey('material'),
                name: 'mmtId',
                fieldStyle: 'background-color:silver',
                //hidden: true,
                itemId: 'mmtId',
                readOnly: true
            },
            {
                fieldLabel: i18n.getKey('sell') + i18n.getKey('material'),
                name: 'smtId',
                fieldStyle: 'background-color:silver',
                //hidden: true,
                itemId: 'smtId',
                readOnly: true
            }, {
                name: 'bomType',
                fieldLabel: i18n.getKey('bomType'),
                xtype: 'combo',
                itemId: 'bomType',
                store: Ext.create('Ext.data.Store', {
                    fields: ['name', 'value'],
                    data: [
                        {name: 'OEM', value: 'OEM'},
                        {name: 'PS', value: 'PS'}
                    ]
                }),
                queryMode: 'local',
                editable: false,
                allowBlank: false,
                displayField: 'name',
                valueField: 'value'
            },{
                name: 'apiVersion',
                fieldLabel: i18n.getKey('apiVersion'),
                xtype: 'combo',
                itemId: 'apiVersion',
                store: Ext.create('Ext.data.Store', {
                    fields: ['name', 'value'],
                    data: [
                        {name: 'V1', value: 'V1'},
                        {name: 'V2', value: 'V2'}
                    ]
                }),
                queryMode: 'local',
                editable: false,
                allowBlank: false,
                displayField: 'name',
                valueField: 'value'
            },
            {
                fieldLabel: i18n.getKey('clazz'),
                name: 'clazz',
                hidden: true,
                itemId: 'clazz',
                value: 'com.qpp.qris.eds.domain.relationship.ProductMaterialsRelationship',
                readOnly: true
            },
            {
                xtype: 'combo',
                name: 'enable',
                itemId: 'enable',
                fieldLabel: i18n.getKey('enable'),
                store: {
                    fields: [
                        'display', 'value'
                    ],
                    data: [
                        {
                            display: 'true',
                            value: true
                        },
                        {
                            display: 'false',
                            value: false
                        }
                    ]
                },
                valueField: 'value',
                editable: false,
                allowBlank: false,
                value: 'true',
                displayField: 'display'
            },
            {
                xtype: 'combo',
                name: 'isAutoConfirmed',
                itemId: 'isAutoConfirmed',
                fieldLabel: i18n.getKey('允许自动审核'),
                store: {
                    fields: [
                        'display', 'value'
                    ],
                    data: [
                        {
                            display: 'true',
                            value: true
                        },
                        {
                            display: 'false',
                            value: false
                        }
                    ]
                },
                valueField: 'value',
                editable: false,
                allowBlank: false,
                value: 'true',
                displayField: 'display'
            },
            {
                xtype: 'combo',
                name: 'isAutoDistributed',
                itemId: 'isAutoDistributed',
                fieldLabel: i18n.getKey('允许自动分配'),
                store: {
                    fields: [
                        'display', 'value'
                    ],
                    data: [
                        {
                            display: 'true',
                            value: true
                        },
                        {
                            display: 'false',
                            value: false
                        }
                    ]
                },
                valueField: 'value',
                editable: false,
                allowBlank: false,
                value: 'true',
                displayField: 'display'
            },
            {
                xtype: 'combo',
                name: 'state',
                itemId: 'state',
                fieldLabel: i18n.getKey('status'),
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        'display', 'value'
                    ],
                    data: [
                        {
                            display: 'DEBUG',
                            value: 'DEBUG'
                        },
                        {
                            display: 'RELEASE',
                            value: 'RELEASE'
                        }, {
                            display: 'DRAFT',
                            value: 'DRAFT'
                        }/*, {
                            display: 'DEPRECATED',
                            value: 'DEPRECATED'
                        }*/
                    ]
                }),
                valueField: 'value',
                editable: false,
                allowBlank: false,
                value: 'DRAFT',
                displayField: 'display'
            },
            {
                xtype: 'valueexfield',
                name: 'condition',
                itemId: 'condition',
                fieldLabel: i18n.getKey('condition'),
                commonPartFieldConfig: {
                    uxTextareaContextData: false,
                    defaultValueConfig: {
                        type: 'Boolean',
                        clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                        typeSetReadOnly: true,
                        clazzSetReadOnly: true
                    }
                }
            },
        ];

        me.title = i18n.getKey('information');

        me.callParent(arguments);

    },
    refreshData: function (data) {
        data.mmtId = JSGetQueryString('mmtId');
        data.clazz = 'com.qpp.qris.eds.domain.relationship.ProductMaterialsRelationship';
        var me = this;
        Ext.Array.each(me.items.items, function (item) {
            item.setValue(data[item.name]);
        });

    },
    getValue: function () {
        var me = this;
        var data = {};
        Ext.Array.each(me.items.items, function (item) {
            data[item.name] = item.getValue();
        });
        return data;
    }


});
