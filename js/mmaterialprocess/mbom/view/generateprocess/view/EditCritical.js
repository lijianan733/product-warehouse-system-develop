Ext.define('CGP.mmaterialprocess.mbom.view.generateprocess.view.EditCritical', {
    extend: 'Ext.window.Window',
    modal: true,
    layout: 'fit',

    initComponent: function () {
        var me = this;
        me.title = i18n.getKey(me.editOrNew) + i18n.getKey('critical');
        me.items = [
            {
                xtype: 'form',
                border: false,
                header: false,
                width: 720,
                padding: 10,
                height: 500,
                defaults: {
                    width: 500,
                    allowBlank: false
                },
                listeners: {
                    afterrender: function (comp) {
                        if (me.editOrNew == 'modify') {
                            var items = comp.items.items;
                            var data = me.record.data;
                            Ext.each(items, function (item) {
                                item.setValue(data[item.name]);
                            });
                        }
                    }
                },
                items: [
                    {
                        xtype: 'combo',
                        fieldLabel: i18n.getKey('type'),
                        name: 'type',
                        editable: false,
                        store: Ext.create('Ext.data.Store', {
                            fields: ['name', 'value'],
                            data: [{
                                name: 'PRINT',
                                value: 'PRINT'
                            }, {
                                name: 'CUT',
                                value: 'CUT'
                            }, {
                                name: 'SCODIX',
                                value: 'SCODIX'
                            },{
                                name: 'MANUFACTURE',
                                value: 'MANUFACTURE'
                            }]
                        }),
                        queryMode: 'local',
                        displayField: 'name',
                        valueField: 'value',
                        allowBlank: false,
                        itemId: 'type'
                    },
                    /*{
                        xtype: 'combo',
                        fieldLabel: i18n.getKey('type'),
                        name: 'type',
                        itemId: 'type',
                        displayFiled: 'name',
                        valueField: 'value',
                        store: Ext.create('Ext.data.Store', {
                            fields: ['name', {name: 'value', type: 'string'}],
                            data: [
                                {name: '正在使用', value: 'EFFECTIVE'},
                                {name: '未使用', value: 'INEFFECTIVE'}
                            ]
                        }),
                        /!*store: Ext.create('Ext.data.Store', {
                            fields: ['name', 'value'],
                            data: [{
                                name: 'PRINT',
                                value: 'PRINT'
                            }, {
                                name: 'CUT',
                                value: 'CUT'
                            }, {
                                name: 'SCODIX',
                                value: 'SCODIX'
                            }]
                        }),*!/
                        queryMode: 'local'
                    },*/
                    {
                        xtype: 'valueexfield',
                        name: 'required',
                        itemId: 'required',
                        fieldLabel: i18n.getKey('required'),
                        commonPartFieldConfig: {
                            uxTextareaContextData: true,
                            defaultValueConfig: {
                                type: 'Boolean',
                                clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                                typeSetReadOnly: true,
                                clazzSetReadOnly: false

                            }
                        }
                    }
                ]
            }
        ];
        me.bbar = ['->', {
            xtype: 'button',
            text: i18n.getKey('confirm'),
            iconCls: 'icon_agree',
            handler: function () {
                var form = me.down('form');
                if (form.isValid()) {
                    Ext.Array.each(form.items.items, function (item) {
                        console.log(item.getValue());
                        me.record.set(item.name, item.getValue());

                    });
                    if (me.editOrNew == 'new') {
                        me.store.add(me.record);
                    }

                    me.close();
                }
            }
        }, {
            xtype: 'button',
            iconCls: 'icon_cancel',
            text: i18n.getKey('cancel'),
            handler: function () {
                me.close();
            }
        }];
        me.callParent(arguments);
    }
});
