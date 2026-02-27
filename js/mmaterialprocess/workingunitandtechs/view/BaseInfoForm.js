/**
 * Created by nan on 2020/3/12.
 */
Ext.Loader.syncRequire([
    'CGP.mmaterialprocess.lossrate.view.tech.TechCharacterTab',
    'CGP.mmaterialprocess.workingunitandtechs.model.WorkingUnitAndTechsModel',
    'CGP.mmaterialprocess.workingunit.store.WorkingUnitsStore'
])
Ext.define('CGP.mmaterialprocess.workingunitandtechs.view.BaseInfoForm', {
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
                    var controller = Ext.create('CGP.mmaterialprocess.workingunitandtechs.controller.Controller');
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
        var workingUnitStore = Ext.create('CGP.mmaterialprocess.workingunit.store.WorkingUnitsStore');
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
                value: 'com.qpp.qris.eds.domain.workingunit.WorkingUnitAndTechsConfig'
            },
            {
                xtype: 'hiddenfield',
                name: '_id',
                itemId: '_id',
                fieldLabel: i18n.getKey('_id')
            },
            {
                name: 'workingUnit',
                itemId: 'workingUnit',
                xtype: 'gridcombo',
                fieldLabel: i18n.getKey('workingUnit'),
                allowBlank: false,
                displayField: 'code',
                valueField: '_id',
                store: workingUnitStore,
                editable: false,
                matchFieldWidth: false,
                gridCfg: {
                    height: 350,
                    width: 550,
                    viewConfig: {
                        enableTextSelection: true
                    },
                    columns: [
                        {
                            text: i18n.getKey('id'),
                            dataIndex: '_id',
                            sortable: true,
                            itemId: 'id'
                        },
                        {
                            text: i18n.getKey('manPowerQty'),
                            dataIndex: 'manPowerQty',
                            itemId: 'manPowerQty',
                            sortable: true
                        },
                        {
                            text: i18n.getKey('code'),
                            dataIndex: 'code',
                            itemId: 'code',
                            sortable: true
                        },
                        {
                            text: i18n.getKey('rate'),
                            dataIndex: 'rate',
                            itemId: 'rate',
                            sortable: true,
                            renderer: function (v) {
                                return v.value + v.unit;
                            }
                        },
                        {
                            text: i18n.getKey('device'),
                            dataIndex: 'device',
                            itemId: 'device',
                            sortable: true,
                            flex: 1,
                            renderer: function (v) {
                                if (v) {
                                    return v.idReference;
                                }
                            }
                        }
                    ],
                    bbar: {
                        xtype: 'pagingtoolbar',
                        store: workingUnitStore,
                        displayInfo: true, // 是否 ? 示， 分 ? 信息
                        displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                        emptyMsg: i18n.getKey('noData')
                    }
                },
                filterCfg: {
                    height: 80,
                    layout: {
                        type: 'column',
                        columns: 2
                    },
                    fieldDefaults: {
                        labelAlign: 'right',
                        width: 250,
                        style: 'margin-right:20px; margin-top : 5px;',
                        labelWidth: 50
                    },
                    items: [
                        {
                            name: '_id',
                            xtype: 'textfield',
                            isLike: false,
                            fieldLabel: i18n.getKey('id'),
                            itemId: '_id'
                        }, {
                            itemId: 'code',
                            name: 'code',
                            xtype: 'textfield',
                            fieldLabel: i18n.getKey('code'),
                        },
                    ]
                },
                valueType: 'id',
                diyGetValue: function () {
                    var me = this;
                    return me.getArrayValue();
                },
                diySetValue: function (data) {
                    var me = this;
                    if (data) {
                        me.setInitialValue([data])
                    }
                }
            },
            {
                xtype: 'toolbar',
                border: '0 0 1 0',
                width: '100%',
                items: [
                    {
                        xtype: 'displayfield',
                        value: "<font style= 'font-size:15px;color:green;font-weight: bold'>" + i18n.getKey('工艺特征')+' (该工作单元将使用的工艺)'+ '</font>',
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
                CGP.mmaterialprocess.workingunitandtechs.model.WorkingUnitAndTechsModel.load(me.recordId, {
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
