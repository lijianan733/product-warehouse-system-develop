Ext.define("CGP.product.edit.component.skuproductcusattribute.AddCusAttriWin",{
    extend: 'Ext.window.Window',
    width: 650,
    height: 450,
    autoScroll: true,
    modal: true,
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('addCustomAttr');
        me.items = [
            {
                xtype: 'form',
                border: false,
                itemId: 'customAttrForm',
                padding: '10px',
                fieldDefaults: {
                    width: 350
                },
                items: [
                    {
                        name: 'name',
                        xtype: 'textfield',
                        allowBlank: false,
                        errorsText: 'name.default can not be null',
                        fieldLabel: i18n.getKey('name'),
                        itemId: 'name'
                    },
                    {
                        name: 'sortOrder',
                        xtype: 'numberfield',
                        allowBlank: false,
                        fieldLabel: i18n.getKey('sortOrder'),
                        autoStripChars: true,
                        itemId: 'sortOrder'
                    },
                    {
                        name: 'validationExp',
                        xtype: 'textfield',
                        allowBlank: false,
                        fieldLabel: i18n.getKey('validationExp'),
                        itemId: 'validationExp'
                    },
                    {
                        name: 'required',
                        xtype: 'combo',
                        fieldLabel: i18n.getKey('required'),
                        store: Ext.create('Ext.data.Store', {
                            fields: [
                                {name: 'name'},
                                {name: 'value', type: 'boolean'}
                            ],
                            data: [
                                {name: '是', value: true},
                                {name: '否', value: false}
                            ]
                        }),
                        editable: false,
                        itemId: 'required',
                        allowBlank: false,
                        displayField: 'name',
                        valueField: 'value'
                    },
                    {
                        name: 'valueType',
                        xtype: 'combo',
                        store: Ext.create("CGP.bommaterial.store.ValueTypeStore"),
                        allowBlank: false,
                        fieldLabel: i18n.getKey('valueType'),
                        editable: false,
                        itemId: 'valueType',
                        valueField: 'code',
                        displayField: 'code'
                    },
                    {
                        name: 'valueDefault',
                        xtype: 'textfield',
                        allowBlank: false,
                        fieldLabel: i18n.getKey('valueDefault'),
                        itemId: 'valueDefault'
                    },
                    {
                        name: 'description',
                        xtype: 'textfield',
                        allowBlank: false,
                        fieldLabel: i18n.getKey('description'),
                        itemId: 'description'
                    },
                    {
                        editable: false,
                        allowBlank: false,
                        name: 'selectType',
                        xtype: 'combo',
                        store: new Ext.data.ArrayStore({
                            fields: [
                                'name'
                            ],
                            data: [
                                ['TextField'],
                                ['TextArea'],
                                ['Date'],
                                ['File'],
                                ['Canvas'],
                                ['DropList'],
                                ['CheckBox'],
                                ['RadioButtons'],
                                ['YesOrNo'],
                                ['Color']
                            ]
                        }),
                        fieldLabel: i18n.getKey('selectInputType'),
                        displayField: 'code',
                        valueField: 'code',
                        itemId: 'SelectType',
                        value: '---' + i18n.getKey('selectInputType ') + '---',
                        listeners: {
                            "change": function (combo, newValue, oldValue) {
                                var window = combo.ownerCt.ownerCt;
                                var options = combo.ownerCt.getComponent('options');
                                var notOptional = ['NON']
                                if (Ext.Array.contains(notOptional, combo.getValue())) {
                                    if (!Ext.isEmpty(options) && options.isVisible()) {
                                        options.setDisabled(true);
                                        options.setVisible(false);
                                    }
                                } else {
                                    if (Ext.isEmpty(options) && Ext.isEmpty(me.record)) {
                                        var options = Ext.create("CGP.bommaterial.edit.module.customerattribute.OptionGrid", {
                                            name: 'options',
                                            fieldLabel: i18n.getKey('options'),
                                            itemId: 'options'
                                        });
                                        window.down('form').add(options);

                                    } else if (!Ext.isEmpty(options)) {
                                        options.setDisabled(false);
                                        options.setVisible(true);
                                    }
                                }
                            }
                        }
                    }
                ]
            }
        ];
        me.bbar = ['->', {
            xtype: 'button',
            text: i18n.getKey('save'),
            handler: function () {
                var data = me.form.getValues();
                if (Ext.isEmpty(me.record)) {
                    me.store.add(data);
                } else {
                    Ext.Object.each(data, function (key, value) {
                        me.record.set(key, value);
                    })
                }
                me.close();
            }
        }, {
            xtype: 'button',
            text: i18n.getKey('cancel'),
            handler: function () {

            }
        }];
        me.listeners = {
            'render': function (window) {
                if (!Ext.isEmpty(me.record)) {
                    var options = Ext.create("CGP.bommaterial.edit.module.customerattribute.OptionGrid", {
                        data: me.record.data.options,
                        name: 'options',
                        fieldLabel: i18n.getKey('options'),
                        itemId: 'options'
                    });
                    window.down('form').add(options);
                }
            }
        }
        me.callParent(arguments);
        me.form = me.down("form");
        if (!Ext.isEmpty(me.record)) {
            me.form.loadRecord(me.record);
        }
    }
})