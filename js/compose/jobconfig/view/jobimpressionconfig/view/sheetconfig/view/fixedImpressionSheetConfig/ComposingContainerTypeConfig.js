Ext.Loader.syncRequire([
    'CGP.common.condition.ConditionFieldV3'
])
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.fixedImpressionSheetConfig.ComposingContainerTypeConfig", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    layout: {
        type: 'table',
        columns: 3
    },
    fieldDefaults: {
        labelAlign: 'right',
        width: 380,
        labelWidth: 120,
        msgTarget: 'side'
    },
    width: "100%",
    padding: '20',
    //border:false,
    bodyStyle: 'border-width: 0 0 1px 0;',
    autoScroll: true,
    scroll: 'vertical',
    data: null,
    initComponent: function () {
        var me = this;
        var contextData = CGP.compose.jobconfig.view.jobimpressionconfig.config.Config.contextData;
        me.items = [
            {
                xtype: 'textfield',
                name: 'name',
                fieldLabel: i18n.getKey('name'),
                itemId: 'name',
                allowBlank: false
            },
            {
                xtype: 'combo',
                itemId: 'type',
                name: 'type',
                fieldLabel: i18n.getKey('sheetType'),
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: [
                        {"value": "front", "displayName": i18n.getKey('front')},
                        {"value": "back", "displayName": i18n.getKey('back')}
                    ]
                }),
                queryMode: 'local',
                displayField: 'displayName',
                valueField: 'value',
                value: 'front',
                allowBlank: false
            },
            // {
            //     xtype: 'numberfield',
            //     name: 'impressionSheetArea',
            //     fieldLabel: i18n.getKey('impressionSheetArea'),
            //     itemId: 'impressionSheetArea',
            //     value: 0,
            //     allowBlank: false
            // },
            {
                xtype: 'conditionfieldv3',
                allowBlank: true,
                fieldLabel: i18n.getKey('生效条件'),
                name: 'conditionDTO',
                itemId: 'conditionDTO',
                contentData: contextData,
                valueType: 'expression',//valueEx,和expression两种类型的返回值
                checkOnly: false,
                tipInfo: '生效条件',
            },
            {
                xtype: 'combo',
                itemId: 'machineNo',
                name: 'machineNo',
                fieldLabel: i18n.getKey('machineNo'),
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: [
                        {"value": "HP5500", "displayName": i18n.getKey('HP5500')},
                        {"value": "HP10000", "displayName": i18n.getKey('HP10000')},
                        {"value": "ESP9908", "displayName": i18n.getKey('ESP9908')}
                    ]
                }),
                queryMode: 'local',
                displayField: 'displayName',
                valueField: 'value',
                value: 'HP10000',
                allowBlank: false
            },
            {
                xtype: 'combo',
                itemId: 'templateLayoutConfig',
                name: 'clazz',
                fieldLabel: i18n.getKey('templateLayoutConfig'),
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: [
                        {
                            "value": "LocalFixedSheetTemplateConfig",
                            "displayName": i18n.getKey('LocalFixedSheetTemplateConfig')
                        },
                        {
                            "value": "PreprocessFixedSheetTemplateConfig",
                            "displayName": i18n.getKey('PreprocessFixedSheetTemplateConfig')
                        }
                    ]
                }),
                queryMode: 'local',
                displayField: 'displayName',
                valueField: 'value',
                value: 'LocalFixedSheetTemplateConfig',
                allowBlank: false,
                editable: false,
                listeners: {
                    change: function (el, newValue, oldValue) {
                        var templateLayout = el.ownerCt.ownerCt;
                        templateLayout.switchShow(newValue != 'LocalFixedSheetTemplateConfig');

                    }
                }
            }
        ];
        me.callParent(arguments);
    },
    listeners: {
        afterrender: function (comp) {
            if (!Ext.isEmpty(comp.data)) {
                comp.setValue(comp.data);
            }
        }
    },
    setValue: function (data) {
        var me = this;
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (item.name == 'clazz') {
                var value = data.clazz;
                item.setValue(value.substr(value.lastIndexOf('.') + 1));
            } else {
                item.setValue(data[item.name]);
            }

        })
    },
    getValue: function () {
        var me = this, data = {};
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (item.name == 'clazz') {
                data[item.name] = 'com.qpp.impression.domain.sheet.' + item.getValue();
            } else if (item.itemId == 'conditionDTO') {
                //特殊处理conditionDTO字段
                data[item.name] = item.diyGetValue ? item.diyGetValue() : item.getValue();
                data.condition = item.getExpression();

            } else {
                data[item.name] = item.getValue();
            }
        });
        return data;
    }
});
