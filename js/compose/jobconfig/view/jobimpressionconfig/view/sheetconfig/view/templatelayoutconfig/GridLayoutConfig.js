/**
 * Created by admin on 2020/7/9.
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.GridLayoutConfig", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    msgTarget: 'none',
    requires: [
        'CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.LayoutExpression',
        'CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.ComposingElements',
        "CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.Rectangle2DField"
    ],
    fieldDefaults: {
        width: 380,
        msgTarget: 'side'
    },
    layout: {
        type: 'table',
        columns: 3
    },
    width: '100%',
    border: false,
    data: null,
    //bodyStyle: 'overflow-x:hidden;overflow-y:scroll',
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'numberfield',
                name: 'elementToComposingAreaDistance',
                fieldLabel: i18n.getKey('elementToComposingAreaDistance'),
                itemId: 'elementToComposingAreaDistance',
                allowBlank: false,
                hidden: true
            },
            {
                xtype: 'numberfield',
                name: 'elementsDistance',
                fieldLabel: i18n.getKey('elementsDistance'),
                itemId: 'elementsDistance',
                allowBlank: false,
                hidden: true
            },
            {
                xtype: 'textfield',
                name: 'composingAreaPaddingHorizontal',
                fieldLabel: i18n.getKey('Horizontal') + i18n.getKey('composingAreaPadding'),
                itemId: 'composingAreaPaddingHorizontal',
                allowBlank: false,
                value: 0
            },
            {
                xtype: 'textfield',
                name: 'composingAreaPaddingVertical',
                fieldLabel: i18n.getKey('Vertical') + i18n.getKey('composingAreaPadding'),
                itemId: 'composingAreaPaddingVertical',
                allowBlank: false,
                colspan: 2,
                value: 0
            },
            {
                xtype: 'textfield',
                name: 'elementsMarginHorizontal',
                fieldLabel: i18n.getKey('Horizontal') + i18n.getKey('elementsMargin'),
                itemId: 'elementsMarginHorizontal',
                allowBlank: false,
                value: 0
            },
            {
                xtype: 'textfield',
                name: 'elementsMarginVertical',
                fieldLabel: i18n.getKey('Vertical') + i18n.getKey('elementsMargin'),
                itemId: 'elementsMarginVertical',
                allowBlank: false,
                colspan: 2,
                value: 0
            },
            {
                xtype: 'expcombo',
                itemId: 'elementIndexExpression',
                name: 'elementIndexExpression',
                fieldLabel: i18n.getKey('elementIndexExpression'),
                width: 380
            },
            {
                xtype: 'combo',
                itemId: 'horizonAlign',
                name: 'horizonAlign',
                fieldLabel: i18n.getKey('horizonAlign'),
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: [
                        {"value": "LEFT", "displayName": i18n.getKey('LEFT')},
                        {"value": "CENTER", "displayName": i18n.getKey('CENTER')},
                        {"value": "RIGHT", "displayName": i18n.getKey('RIGHT')}
                    ]
                }),
                queryMode: 'local',
                displayField: 'displayName',
                valueField: 'value',
                value: 'LEFT',
                allowBlank: false,
                editable: false
            },
            {
                xtype: 'combo',
                itemId: 'verticalAlign',
                name: 'verticalAlign',
                fieldLabel: i18n.getKey('verticalAlign'),
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: [
                        {"value": "TOP", "displayName": i18n.getKey('TOP')},
                        {"value": "CENTER", "displayName": i18n.getKey('CENTER')},
                        {"value": "BOTTOM", "displayName": i18n.getKey('BOTTOM')}
                    ]
                }),
                queryMode: 'local',
                displayField: 'displayName',
                valueField: 'value',
                value: 'TOP',
                allowBlank: false,
                editable: false,
            },
            {
                xtype: 'combo',
                itemId: 'tryRotate',
                name: 'tryRotate',
                fieldLabel: i18n.getKey('尝试旋转角度'),
                displayField: 'display',
                valueField: 'value',
                editable: true,
                regex:/\d/,
                value: '90',
                emptyText: '可自行填入所需角度',
                tipInfo: 'grid布局中会尝试旋转占位符,判断是否旋转后可以填入更多的page',
                store: {
                    fields: ['value', 'display'],
                    data: [
                        {"value": "90", "display": '90'},
                        {"value": "-90", "display": '-90'},
                    ]
                },
            },
            {
                xtype: 'rectangle2d',
                itemId: 'composingArea',
                name: 'composingArea',
                fieldLabel: i18n.getKey('composingArea'),
                width: 900,
                margin: '5px 0px',
                colspan: 3
            },

            Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.GridLayoutElementFieldSet', {
                itemId: 'gridLayoutElementFieldSet',
                name: 'elementConfigs',
                width: '100%',
                colspan: 3
            })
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

    isValid: function () {
        var me = this;
        var isValid = true;
        me.items.items.forEach(function (item) {
            if (item.rendered) {
                if (item.isValid() == false) {
                    isValid = false;
                }
            }
        });
        return isValid;
    },
    setValue: function (data) {
        var me = this;
        var items = me.items.items;
        if (!Ext.isEmpty(data?.elementToComposingAreaDistance) || !Ext.isEmpty(data?.elementsDistance)) {
            me.items.items[0].show();
            me.items.items[1].show();
            me.items.items[2].hide();
            me.items.items[3].hide();
            me.items.items[4].hide();
            me.items.items[5].hide();
        }
        Ext.Array.each(items, function (item, index) {
            if (item.xtype == 'expcombo') {
                item.setValue(data[item.name]?.expression);
                if (data[item.name] && data[item.name]['expression']) {
                    item.setValue(data[item.name]['expression']);
                }
            } else {
                if (!item.hidden) {
                    item.setValue(data[item.name]);
                }
            }
        })
    },
    getValue: function () {
        var me = this, data = {
            "clazz": 'com.qpp.impression.domain.container.layout.GridLayoutConfig'
        };
        var items = me.items.items;

        Ext.Array.each(items, function (item) {
            if (item.xtype == 'expcombo') {
                data[item.name] = {
                    "clazz": "com.qpp.cgp.expression.Expression",
                    "expression": item.getValue(),
                    "expressionEngine": "JavaScript",
                    "resultType": "Number"
                }
            } else {
                if (!item.hidden) {
                    data[item.name] = item.getValue();
                }
            }
        });
        return data;
    }
});
