/**
 * @Description:范围的值,显示和编辑功能.和显示最简单范围信息
 * @author nan
 * @date 2024/10/28
 */
Ext.define('CGP.common.range.view.RangeComboField', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.range_combo_field',
    defaults: {},
    labelAlign: 'left',
    layout: {
        type: 'table',
        columns: 2
    },
    exampleData: null,//内置数据数组 [{display:'',rangeData:'rangeData function(){},tag:'xxx'}]
    defaultValueTag: '',//默认选中的配置标识
    errorInfo: '',
    comboConfig: null,

    rawValue: null,//初始值
    contentAttributeStore: null,
    skuAttribute: null,
    initComponent: function () {
        var me = this;
        me.exampleData = me.exampleData || [
            {
                display: 'SimpleConstraintRange',
                rangeData: null,
                tag: 'SimpleConstraintRange'
            },
            {
                display: 'CompositeConstraintRange',
                rangeData: null,
                tag: 'CompositeConstraintRange'
            },
            {
                display: 'SwitchConstraintRange',
                rangeData: null,
                tag: 'SwitchConstraintRange'
            }

        ];
        me.items = [
            Ext.Object.merge({
                xtype: 'combo',
                width: 300,
                itemId: 'expressionCombo',
                store: {
                    xtype: 'store',
                    fields: [
                        'display',
                        'rangeData',
                        'tag'//标识
                    ],
                    data: me.exampleData
                },
                displayField: 'display',
                valueField: 'tag',
                editable: false,
                haveReset: true,
                allowBlank: me.allowBlank,
                flex: 1,
                value: me.defaultValueTag,
                margin: '0px 5px 0px 0px',
                onTrigger1Click: function () {
                    var me = this;
                    //没法直接使用setValue来设置,各个组件的setValue不同
                    //把默认的数据设置为null
                    me.originalValue = null;
                    me.reset();
                    me.ownerCt.setValue();
                },
            }, me.comboConfig),
            {
                xtype: 'button',
                text: i18n.getKey('编辑配置'),
                iconCls: 'icon_check',
                width: 120,
                handler: function () {
                    me.expressionWind();
                }
            },
            {
                xtype: 'displayfield',
                hidden: true,
                width: 450,
                itemId: 'displayInfo',
                value: 'xxxxxxxxxxxxxxxx',
                colspan: 2
            },
        ];
        me.callParent();
        const expressionCombo = me.getComponent('expressionCombo');
        expressionCombo.on('select', function (comp, selection) {
            var me = this;
            var comboValueExField = me.ownerCt;
            comboValueExField.expressionWind();
        })
    },
    expressionWind: function () {
        var me = this;
        var comboVal = me.getComponent('expressionCombo').getValue();
        if (comboVal) {
            var rangeData = '';
            me.exampleData.map(function (item) {
                if (comboVal == item.tag) {
                    rangeData = item.rangeData;
                }
            });
            var componentName = ';';
            if (comboVal == 'SimpleConstraintRange') {
                componentName = 'simple_constraint_range_form';
            } else if (comboVal == 'SwitchConstraintRange') {
                componentName = 'switch_constraint_range_form';
            } else if (comboVal == 'CompositeConstraintRange') {
                componentName = 'composite_constraint_range_form';
            }
            var win = Ext.create('Ext.window.Window', {
                modal: true,
                constrain: true,
                title: '范围',
                layout: {
                    type: 'fit'
                },
                rangeComboField: me,
                width: 800,
                minHeight: 450,
                maximizable: true,
                items: [
                    {
                        xtype: componentName,
                        itemId: 'form',
                        contentAttributeStore: me.contentAttributeStore,
                        skuAttribute: me.skuAttribute,
                        listeners: {
                            afterrender: function () {
                                var me = this;
                                if (rangeData) {
                                    me.setValue(rangeData);
                                }
                            }
                        }
                    }
                ],
                bbar: {
                    xtype: 'bottomtoolbar',
                    saveBtnCfg: {
                        handler: function (btn) {
                            var win = btn.ownerCt.ownerCt;
                            var form = win.getComponent('form');
                            if (form.isValid()) {
                                var data = form.getValue();
                                console.log(data);
                                win.rangeComboField.setValue(data);
                                win.close();
                            }
                        }
                    }
                }
            });
            win.show();
        } else {
            Ext.Msg.alert('提示', '请选择一范围类型');
        }
    },

    isValid: function () {
        var me = this;
        if (me.allowBlank == false) {
            var isValid = me.getComponent('expressionCombo').isValid();
            if (isValid == false) {
                me.errorInfo = '不允许为空';
            }
            var tag = me.getComponent('expressionCombo').getValue();
            var store = me.getComponent('expressionCombo').store;
            store.proxy.data.map(function (item) {
                if (tag == item.tag && Ext.isEmpty(item.rangeData)) {
                    isValid = false;
                    me.errorInfo = '范围必须赋值';
                    me.getComponent('expressionCombo').setActiveErrors(me.errorInfo);
                }
            });
            return isValid;
        } else {
            return true;
        }
    }
    ,
    getErrors: function () {
        var me = this;
        return me.errorInfo;
    }
    ,
    getValue: function () {
        var me = this;
        if (me.rendered) {
            var tag = me.getComponent('expressionCombo').getValue();
            var result = '';
            var store = me.getComponent('expressionCombo').store;
            store.proxy.data.map(function (item) {
                if (tag == item.tag) {
                    result = item.rangeData;
                }
            });
            return result;
        } else {
            return me.rawValue;
        }
    }
    ,
    setValue: function (data) {
        var me = this;
        me.suspendLayouts();
        var displayInfo = me.getComponent('displayInfo');
        displayInfo.hide();
        if (data) {
            var store = me.getComponent('expressionCombo').store;
            store.proxy.data.map(function (item) {
                if (item.tag == data.clazz) {
                    item.rangeData = data;
                }
            });
            var record = store.findRecord('tag', data.clazz);
            record.set('rangeData', data.rangeData);
            store.load({
                callback: function () {
                    me.getComponent('expressionCombo').setValue(data.clazz);
                }
            });
            //如果是普通范围值，显示其内容
            var controller = Ext.create('CGP.common.range.controller.Controller');
            if (data && data.clazz == 'SimpleConstraintRange') {
                var str = controller.buildRangeStr(data.range);
                displayInfo.show();
                displayInfo.setValue('<font color="green">' + str + '</font>');
            }
        }
        me.resumeLayouts();
        me.doLayout();
    }
})