/**
 * @Description: 三种类型，固定值，表达式，纯表达式
 * @author nan
 * @date 2024/10/22
 */
Ext.Loader.syncRequire([
    'CGP.common.range.view.RangeValueFieldV3'
])
Ext.define('CGP.common.range.view.SimpleContinusRangeFieldSet', {
    alias: 'widget.simple_continus_range_fieldset',
    extend: 'Ext.ux.form.field.UxFieldSet',
    defaults: {
        width: '100%',
    },
    layout: 'vbox',
    contentAttributeStore: null,//属性上下文
    getErrors: function () {
        return '该配置必须完备';
    },
    diyGetValue: function () {
        var me = this;
        var data = me.getValue();
        if (data.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.FixedConstraintRangeDTO') {
            var result = {
                clazz: data.clazz,
            };
            if (!Ext.isEmpty(data.fitValue.minValue)) {
                result.min = data.fitValue.minValue;
                result.leftOpen = !data.fitValue.isEqualToMin;
            }
            if (!Ext.isEmpty(data.fitValue.maxValue)) {
                result.max = data.fitValue.maxValue;
                result.rightOpen = !data.fitValue.isEqualToMax;
            }
            return result;
        } else if (data.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.DynamicConstraintRangeDTO') {
            var result = {
                clazz: data.clazz
            };
            if (!Ext.isEmpty(data.expressionValue.minValue)) {
                result.minExp = data.expressionValue.minValue;
                result.leftOpen = !data.expressionValue.isEqualToMin;
            }
            if (!Ext.isEmpty(data.expressionValue.maxValue)) {
                result.maxExp = data.expressionValue.maxValue;
                result.rightOpen = !data.expressionValue.isEqualToMax;
            }
            return result;
        } else if (data.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CustomConstraintRangeDTO') {
            return {
                clazz: data.clazz,
                rangeExpression: data.diyExpressionValue.operation.expression
            };
        }
    },
    /**
     * {
     *                                             "isInclude": false,
     *                                             "type": "single",
     *                                             "description": "普通范围",
     *                                             "range": {
     *                                                 "type": "fitValue",
     *                                                 "parent": null,
     *                                                 "isInclude": null,
     *                                                 "min": 1,
     *                                                 "leftOpen": true,
     *                                                 "max": 100,
     *                                                 "rightOpen": true
     *                                             }
     *                                         }
     * @param data
     */
    diySetValue: function (data) {
        var me = this;
        if (data) {
            if (data.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.FixedConstraintRangeDTO') {
                me.setValue({
                    type: 'fitValue',
                    fitValue: {
                        "minValue": data.min,
                        "maxValue": data.max,
                        "isEqualToMin": Ext.isEmpty(data.leftOpen) ? null : !data.leftOpen,
                        "isEqualToMax": Ext.isEmpty(data.rightOpen) ? null : !data.rightOpen,
                    }
                });
            } else if (data.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.DynamicConstraintRangeDTO') {
                me.setValue({
                    type: 'expressionValue',
                    expressionValue: {
                        minValue: data.minExp,
                        maxValue: data.maxExp,
                        isEqualToMin: Ext.isEmpty(data.leftOpen) ? null : !data.leftOpen,
                        isEqualToMax: Ext.isEmpty(data.rightOpen) ? null : !data.rightOpen,
                    }
                });
            } else if (data.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CustomConstraintRangeDTO') {
                me.setValue({
                    type: 'diyExpressionValue',
                    diyExpressionValue: {
                        "clazz": "com.qpp.cgp.domain.executecondition.InputCondition",
                        "conditionType": "custom",
                        "operation": {
                            "operations": [],
                            "clazz": "com.qpp.cgp.domain.executecondition.operation.CustomExpressionOperation",
                            "expression": data.rangeExpression
                        }
                    }
                });
            }
        } else {
            me.setValue({
                type: 'fitValue',
                fitValue: {
                    "minValue": null,
                    "maxValue": null,
                    "isEqualToMin": null,
                    "isEqualToMax": null
                }
            });
        }
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'radiogroup',
                fieldLabel: '取值方式',
                columns: 3,
                name: 'clazz',
                itemId: 'clazz',
                defaults: {
                    width: 100,
                },
                hidden: true,
                items: [
                    {
                        boxLabel: '固定值',
                        name: 'value',
                        inputValue: 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.FixedConstraintRangeDTO',
                        checked: true,
                    },
                    {
                        boxLabel: '表达式',
                        name: 'value',
                        inputValue: 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.DynamicConstraintRangeDTO'
                    },
                    {
                        boxLabel: '自定义',
                        name: 'value',
                        inputValue: 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CustomConstraintRangeDTO'
                    }
                ],
                diyGetValue: function () {
                    var data = this.getValue();
                    return data.value;
                },
                diySetValue: function (data) {
                    this.setValue({
                        value: data
                    });
                },
                listeners: {
                    change: function (field, newValue, oldValue) {
                        var fitValue = field.ownerCt.getComponent('fitValue');
                        var expressionValue = field.ownerCt.getComponent('expressionValue');
                        var diyExpressionValue = field.ownerCt.getComponent('diyExpressionValue');
                        var arr = [fitValue, expressionValue, diyExpressionValue];
                        arr.map(function (item) {
                            if (newValue?.value == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.FixedConstraintRangeDTO') {
                                item.setDisabled(!('fitValue' == item.itemId));
                                item.setVisible('fitValue' == item.itemId);
                            } else if (newValue?.value == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.DynamicConstraintRangeDTO') {
                                item.setDisabled(!('expressionValue' == item.itemId));
                                item.setVisible('expressionValue' == item.itemId);
                            } else if (newValue?.value == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CustomConstraintRangeDTO') {
                                item.setDisabled(!('diyExpressionValue' == item.itemId));
                                item.setVisible('diyExpressionValue' == item.itemId);
                            }

                        });
                    }
                }
            },
            {
                xtype: 'rangevaluefield',
                name: 'fitValue',
                itemId: 'fitValue',
                allowBlank: false,
                labelAlign: 'left',
                fieldLabel: i18n.getKey('值范围'),

            },
            {
                xtype: 'rangevaluefieldv3',
                name: 'expressionValue',
                itemId: 'expressionValue',
                allowBlank: false,
                hidden: true,
                disabled: true,
                labelAlign: 'left',
                contentAttributeStore: me.contentAttributeStore,
                fieldLabel: i18n.getKey('表达式'),

            },
            {
                xtype: 'expression_textarea',
                name: 'diyExpressionValue',
                itemId: 'diyExpressionValue',
                allowBlank: false,
                labelAlign: 'left',
                hidden: true,
                disabled: true,
                fieldLabel: i18n.getKey('自定义'),
                minHeight: 150,
                flex: 1,
                resultType: 'expression',
                contentAttributeStore: me.contentAttributeStore,
                toolbarCfg:{
                    enableOverflow: true,
                    items: [
                        {
                            xtype: 'button',
                            text: '编辑表达式',
                            count: 0,
                            itemId: 'edit',
                            iconCls: 'icon_edit',
                            handler: function (btn) {
                                var description = btn.up('[xtype=expression_textarea]');
                                var controller = Ext.create('CGP.common.condition.controller.Controller');
                                var str = description.getValue();
                                var expression = controller.splitFunctionBody(str);
                                if (JSGetQueryString('groupId')) {
                                    var data = Ext.clone(window.attributeV2.groupTreeStoreData);
                                    var groupTreeStoreDataStore = Ext.create('CGP.productattributemappingv2.store.GroupTreeStore', {
                                        root: {
                                            expanded: true,
                                            children: data
                                        }
                                    });
                                    var win = Ext.create('CGP.common.range.view.condition.SpecialCustomConditionWin', {
                                        animateTarget: btn.el,//动画的起点
                                        initData: expression,
                                        contextType: 'normal',
                                        groupTreeStoreDataStore: groupTreeStoreDataStore,
                                        saveHandler: function (str) {
                                            var expression = controller.splitFunctionBody(str);
                                            description.setValue(expression);
                                        }
                                    });
                                    win.show()
                                } else {
                                    var win = Ext.create('CGP.common.condition.view.customexpression.CustomConditionWindow', {
                                        animateTarget: btn.el,//动画的起点
                                        initData: expression,
                                        contextType: 'normal',//上下文的形式 是normal还是profile,diyContext
                                        contentAttributeStore: me.contentAttributeStore,
                                        saveHandler: function (str) {
                                            var expression = controller.splitFunctionBody(str);
                                            description.setValue(expression);
                                        }
                                    });
                                    win.show()
                                }
                            }
                        },
                        {
                            xtype: 'button',
                            text: '格式化',
                            iconCls: 'icon_config',
                            handler: function (btn) {
                                var description = btn.up('[xtype=expression_textarea]');
                                var str = description.getValue();
                                var tabchar = ' ';
                                var tabsize = '4';
                                description.setValue(window.js_beautify(str, tabsize, tabchar));
                            }
                        },
                    ]
                }
            }
        ];
        me.callParent();
    }
})