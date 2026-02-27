/**
 * Created by admin on 2020/7/9.
 */
Ext.define("CGP.compose.signature.view.ComposingContainerTypeConfig", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    fieldDefaults: {
        labelAlign: 'right',
        width: 380,
        labelWidth: 120,
        msgTarget: 'side'
    },
    width: "100%",
    border: false,
    padding: '20',
    autoScroll: true,
    scroll: 'vertical',
    data: null,
    initComponent: function () {
        var me = this;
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
                itemId: 'contentSortOrderType',
                name: 'contentSortOrderType',
                fieldLabel: i18n.getKey('contentSortOrderType'),
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: [
                        {"value": "SEQUENCE", "displayName": i18n.getKey('SEQUENCE')},
                        {"value": "LOOP", "displayName": i18n.getKey('LOOP')}
                    ]
                }),
                queryMode: 'local',
                displayField: 'displayName',
                valueField: 'value',
                value: 'SEQUENCE',
                editable: false,
                allowBlank: false,
                tipInfo: 'contentSortOrderType',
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
                }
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
                editable: false,
                queryMode: 'local',
                displayField: 'displayName',
                valueField: 'value',
                value: 'CENTER',
                allowBlank: false,
                tipInfo: 'contentSortOrderType',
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
                allowBlank: false
            },
            {
                xtype: 'combo',
                itemId: 'templateLayoutConfig',
                name: 'templateLayoutConfig',
                fieldLabel: i18n.getKey('templateLayoutConfig'),
                store: {
                    xtype: 'store',
                    fields: ['value', 'displayName'],
                    data: [
                        {
                            "value": "LocalTemplateLayoutConfig",
                            "displayName": i18n.getKey('LocalTemplateLayoutConfig')
                        },
                        {
                            "value": "PreprocessTemplateLayoutConfig",
                            "displayName": i18n.getKey('PreprocessTemplateLayoutConfig')
                        }
                    ]
                },
                queryMode: 'local',
                displayField: 'displayName',
                valueField: 'value',
                value: 'LocalTemplateLayoutConfig',
                allowBlank: false,
                editable: false,
                listeners: {
                    change: function (el, newValue, oldValue) {
                        var templateLayout = el.ownerCt.ownerCt;
                        var localTemplate = templateLayout.getComponent('localTemplate');
                        var preprocessTemplate = templateLayout.getComponent('preprocessTemplate');
                        if (newValue == 'LocalTemplateLayoutConfig') {
                            localTemplate.show();
                            preprocessTemplate.hide();
                        } else {
                            preprocessTemplate.show();
                            localTemplate.hide();
                        }
                    }
                }
            },
            {
                //PlaceHolderContentSortOrderType的值为loop的时候必须填值
                xtype: 'booleancombo',
                name: 'reserveDescriptionPagePlace',
                itemId: 'reserveDescriptionPagePlace',
                value: false,
                haveReset: true,
                fieldLabel: i18n.getKey('是否保留描述页位置'),
                tipInfo: '当处于contentSortOrderType为SEQUENCE时,且关联的page为混排,该配置才生效<br>' +
                    '当处于contentSortOrderType为LOOP时该配置一直生效'
            },
            {
                name: 'loopFillStrategyConfig',
                itemId: 'loopFillStrategyConfig',
                xtype: 'uxfieldcontainer',
                hidden: true,
                width: 380,
                disabled: true,
                defaults: {},
                layout: 'fit',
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
            if (item.name == 'templateLayoutConfig') {
                var value = data[item.name].clazz;
                item.setValue(value.substr(value.lastIndexOf('.') + 1));
            } else {
                item.setValue(data[item.name]);
            }

        })
    },
    getValue: function (data) {
        var me = this;
        var items = me.items.items;

        Ext.Array.each(items, function (item) {
            data[item.name] = item.getValue();
        });
        return data;
    }
});
