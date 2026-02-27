/**
 * Created by admin on 2020/7/9.
 */
Ext.Loader.syncRequire([
    'CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.PrintSize',
    'CGP.common.condition.ConditionFieldV3'
])
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.ComposingContainerTypeConfig", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    layout: {
        type: 'column',
    },
    defaults: {
        labelAlign: 'right',
        width: 380,
        labelWidth: 120,
        margin: 5,
        msgTarget: 'side'
    },
    width: "100%",
    padding: '20',
    bodyStyle: 'border-width: 0 0 1px 0;',
    autoScroll: true,
    scroll: 'vertical',
    data: null,
    initComponent: function () {
        var me = this;
        //定义好上下文变量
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
                xtype: 'numberfield',
                name: 'impressionSheetArea',
                fieldLabel: i18n.getKey('impressionSheetArea'),
                itemId: 'impressionSheetArea',
                value: 0,
                allowBlank: false
            },
            {
                xtype: 'combo',
                itemId: 'machineNo',
                name: 'machineNo',
                fieldLabel: i18n.getKey('机器号'),
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: [
                        {"value": "EPSON7710", "displayName": i18n.getKey('EPSON7710')},
                        {"value": "HP5500", "displayName": i18n.getKey('HP5500')},
                        {"value": "HP10000", "displayName": i18n.getKey('HP10000')},
                        {"value": "EPSON9908", "displayName": i18n.getKey('EPSON9908')},
                        {"value": "EPSON7280", "displayName": i18n.getKey('EPSON7280')}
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
                itemId: 'contentSortOrderType',
                name: 'contentSortOrderType',
                fieldLabel: i18n.getKey('contentSortOrderType'),
                displayField: 'displayName',
                valueField: 'value',
                value: 'SEQUENCE',
                editable: false,
                allowBlank: false,
                queryMode: 'local',
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: [
                        {"value": "SEQUENCE", "displayName": i18n.getKey('SEQUENCE')},
                        {"value": "LOOP", "displayName": i18n.getKey('LOOP')}
                    ]
                }),
                listeners: {
                    change: function (comp, newValue, oldValue) {
                        if (newValue == 'SEQUENCE') {
                            comp.ownerCt.getComponent('loopFillStrategyConfig').setVisible(false);
                            comp.ownerCt.getComponent('loopFillStrategyConfig').setDisabled(true);
                            //选填
                            comp.ownerCt.getComponent('reserveDescriptionPagePlace').setAllowBlank(true);
                        } else {
                            comp.ownerCt.getComponent('loopFillStrategyConfig').setVisible(true);
                            comp.ownerCt.getComponent('loopFillStrategyConfig').enable();
                            //必填
                            comp.ownerCt.getComponent('reserveDescriptionPagePlace').setAllowBlank(false);
                        }
                    }
                },

            },
            {
                xtype: 'combo',
                itemId: 'fillStrategy',
                name: 'fillStrategy',
                fieldLabel: i18n.getKey('fillStrategy'),
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: [
                        {"value": "FULL", "displayName": i18n.getKey('FULL')},
                        {"value": "CENTER", "displayName": i18n.getKey('CENTER')}
                    ]
                }),
                queryMode: 'local',
                displayField: 'displayName',
                valueField: 'value',
                value: 'FULL',
                editable: false,
                allowBlank: false
            },
            {
                xtype: 'combo',
                itemId: 'emptyPlaceHolderFillStrategy',
                name: 'emptyPlaceHolderFillStrategy',
                fieldLabel: i18n.getKey('emptyPlaceHolderFillStrategy'),
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: [
                        {"value": "REPEAT", "displayName": i18n.getKey('REPEAT')},
                        {"value": "EMPTY", "displayName": i18n.getKey('EMPTY')}
                    ]
                }),
                queryMode: 'local',
                displayField: 'displayName',
                valueField: 'value',
                value: 'EMPTY',
                editable: false,
                allowBlank: false
            },
            /*
                        {
                            xtype: 'combo',
                            itemId: 'sparePlaceHolderFillStrategy',
                            name: 'sparePlaceHolderFillStrategy',
                            fieldLabel: i18n.getKey('sparePlaceHolderFillStrategy'),
                            store: Ext.create('Ext.data.Store', {
                                fields: ['value', 'displayName'],
                                data: [
                                    {"value": "REPEAT", "displayName": i18n.getKey('REPEAT')},
                                    {"value": "EMPTY", "displayName": i18n.getKey('EMPTY')},
                                    {"value": null, "displayName": i18n.getKey('NONE')}
                                ]
                            }),
                            queryMode: 'local',
                            listeners: {
                                afterrender: function (comp){
                                    if(Ext.isEmpty(comp.getValue())){
                                        comp.select('NONE');
                                    }
                                }
                            },
                            displayField: 'displayName',
                            valueField: 'value',
                            value: null,
                            editable: false,
                            allowBlank: false,
                            disabled:true
                        },
            */

            {
                //PlaceHolderContentSortOrderType的值为loop的时候必须填值
                xtype: 'booleancombo',
                name: 'reserveDescriptionPagePlace',
                itemId: 'reserveDescriptionPagePlace',
                haveReset: true,
                fieldLabel: i18n.getKey('是否保留描述页位置'),
                tipInfo: '当处于contentSortOrderType为SEQUENCE时,且关联的page为混排,该配置才生效<br>' +
                    '当处于contentSortOrderType为LOOP时该配置一直生效'
            },
            {
                xtype: 'combo',
                itemId: 'templateLayoutConfig',
                name: 'templateLayoutConfig',
                tipInfo: 'LocalTemplateLayoutConfig：是指本地固定模板<br>' +
                    'PreprocessTemplateLayoutConfig:是指远程模板, 一般可变尺寸产品使用',
                fieldLabel: i18n.getKey('templateLayoutConfig'),
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: [
                        {"value": "LocalTemplateLayoutConfig", "displayName": i18n.getKey('LocalTemplateLayoutConfig')},
                        {
                            "value": "PreprocessTemplateLayoutConfig",
                            "displayName": i18n.getKey('PreprocessTemplateLayoutConfig')
                        }
                    ]
                }),
                queryMode: 'local',
                displayField: 'displayName',
                valueField: 'value',
                value: 'LocalTemplateLayoutConfig',
                allowBlank: true,
                editable: false,
                listeners: {
                    change: function (el, newValue, oldValue) {
                        var templateLayout = el.ownerCt.ownerCt;
                        templateLayout.switchShow(newValue != 'LocalTemplateLayoutConfig');

                    }
                }
            },
            {
                name: 'loopFillStrategyConfig',
                itemId: 'loopFillStrategyConfig',
                xtype: 'uxfieldcontainer',
                layout: 'fit',
                hidden: true,
                disabled: true,
                defaults: {},
                margin: 0,
                items: [
                    {
                        xtype: 'booleancombo',
                        name: 'loopFillNotFullSheet',
                        itemId: 'loopFillNotFullSheet',
                        value: false,
                        labelAlign: 'right',
                        labelWidth: 120,
                        msgTarget: 'side',
                        fieldLabel: i18n.getKey('page循环填充非满版'),
                    },
                ],
                diyGetValue: function () {
                    var me = this;
                    if (me.disabled == false) {
                        return me.getValue();
                    }
                }
            },

            Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.PrintSize', {
                itemId: 'printSize',
                width: '100%',
                border: 0,
                colspan: 3
            }),
            // {
            //     xtypt: 'printsize',
            //     itemId: 'printSize',
            //     height: 30,
            //     colspan: 2
            // },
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
        //如果有reserveDescriptionPagePlace这个字段，就用这个值,
        // 因为只要修改后data.loopFillStrategyConfig里面就永远不会有reserveDescriptionPagePlace字段
        if (!Ext.isEmpty(data.loopFillStrategyConfig?.reserveDescriptionPagePlace)) {
            var reserveDescriptionPagePlace = data.loopFillStrategyConfig?.reserveDescriptionPagePlace;
            if (reserveDescriptionPagePlace) {
                data.reserveDescriptionPagePlace = data.loopFillStrategyConfig.reserveDescriptionPagePlace;
                data.loopFillStrategyConfig.reserveDescriptionPagePlace = false;
            }
        }
        Ext.Array.each(items, function (item) {
            if (item.name == 'templateLayoutConfig') {
                var value = data[item.name].clazz;
                item.setValue(value.substr(value.lastIndexOf('.') + 1));
            } else if (item.itemId == 'printSize') {
                item.setValue(data);
            } else {
                item.setValue(data[item.name]);
            }

        })
    },
    getValue: function (data) {
        var me = this;
        var items = me.items.items;
        data = data || {};
        Ext.Array.each(items, function (item) {
            if (item.itemId == 'printSize') {
                data = Ext.merge(data, item.getValue());
            } else if (item.itemId == 'conditionDTO') {
                //特殊处理conditionDTO字段
                data[item.name] = item.diyGetValue ? item.diyGetValue() : item.getValue();
                data.condition = item.getExpression();

            } else {
                if (item.name == 'sparePlaceHolderFillStrategy' && item.getValue() == 'NONE') {
                    data[item.name] = null;
                } else {
                    data[item.name] = item.diyGetValue ? item.diyGetValue() : item.getValue();
                }
            }
        });
        return data;
    }
});
