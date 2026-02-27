/**
 * Created by nan on 2020/3/12.
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.lossrate.view.tech.TechCharacterTab',
    'CGP.mmaterialprocess.techclassificationdescription.model.TechClassificationDescriptionModel'
])
Ext.define('CGP.mmaterialprocess.techclassificationdescription.view.BaseInfoForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    requires: ['Ext.ux.form.ErrorStrickForm'],
    alias: 'widget.baseinfoform',
    defaults: {
        allowBlank: false,
        padding: '10 25 0 25',
        width: 400
    },
    tbar: [
        {
            xtype: 'button',
            text: i18n.getKey('save'),
            iconCls: 'icon_save',
            handler: function (btn) {
                var me = this;
                var form = btn.ownerCt.ownerCt;
                if (form.isValid()) {
                    var data = form.getValue();
                    var controller = Ext.create('CGP.mmaterialprocess.techclassificationdescription.controller.Controller');
                    controller.saveConfig(data, form);
                }
            }
        }
    ],
    getValue: function (data) {
        var me = this;
        var result = {};
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.itemId == 'techCharacterTab') {
                var techCharacters = item.getValue();
                result.techCharacters = techCharacters.techCharacters;
            } else {
                if (item.diyGetValue) {
                    result[item.getName()] = item.diyGetValue();
                } else if (item.getValue) {
                    result[item.getName()] = item.getValue();
                }
            }
        }
        return result;
    },
    setValue: function (data) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.itemId == 'techCharacterTab') {
                item.setValue({
                    techCharacters: data['techCharacters'] || []
                })
            } else {
                if (item.diySetValue) {
                    item.diySetValue(data[item.getName()]);
                } else if (item.setValue) {
                    item.setValue(data[item.getName()]);
                }
            }
        }
    },
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.techclassificationdescription.controller.Controller');
        me.items = [
            {
                xtype: 'textfield',
                name: 'description',
                itemId: 'description',
                fieldLabel: i18n.getKey('description')
            },
            {
                xtype: 'hiddenfield',
                name: 'clazz',
                itemId: 'clazz',
                value: 'com.qpp.qris.eds.domain.archives.TechClassificationDescription'
            },
            {
                xtype: 'hiddenfield',
                name: '_id',
                itemId: '_id',
                fieldLabel: i18n.getKey('_id')
            },
            {
                xtype: 'multicombobox',
                allowBlank: false,
                editable: false,
                msgTarget: 'side',
                name: 'optionalArchives',
                itemId: 'optionalArchives',
                fieldLabel: i18n.getKey('technology') + i18n.getKey('tag'),
                displayField: 'name',
                multiSelect: true,
                arrayResult: true,
                valueField: 'value',
                titleField: 'value',
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        'name', 'value'
                    ],
                    data: [
                        {
                            name: 'CUT',
                            value: 'CUT'
                        },
                        {
                            name: 'PRINT',
                            value: 'PRINT'
                        },
                        {
                            name: 'SCODIX',
                            value: 'SCODIX'
                        },
                    ]
                })
            },
            {
                xtype: 'toolbar',
                border: '0 0 1 0',
                width: '100%',
                items: [
                    {
                        xtype: 'displayfield',
                        value: "<font style= 'font-size:15px;color:green;font-weight: bold'>" + i18n.getKey('工艺特征') + ' (该工艺类型将使用的工艺)' + '</font>',
                    }
                ]

            },
            {
                xtype: 'techcharactertab',
                itemId: 'techCharacterTab',
                width: '100%',
                height: 500,
                border: false,
                padding: '10 25 0 25',
                header: false,
                plain: true,
                getName: function () {
                    return 'techCharacters';
                },
            },
        ];
        me.callParent();
    },
    listeners: {
        afterrender: function () {
            var me = this;
            if (me.recordId) {
                CGP.mmaterialprocess.techclassificationdescription.model.TechClassificationDescriptionModel.load(me.recordId, {
                    scope: this,
                    failure: function (record, operation) {
                        //do something if the load failed
                    },
                    success: function (record, operation) {
                        console.log(record.getData());
                        me.setValue(record.getData());

                    },
                    callback: function (record, operation) {
                        //do something whether the load succeeded or failed
                    }
                })
            }
        }
    }
})
