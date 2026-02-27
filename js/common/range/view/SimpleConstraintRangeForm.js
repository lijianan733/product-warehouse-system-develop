/**
 * @Description:
 * @author nan
 * @date 2024/10/25
 */
Ext.Loader.syncRequire([
    'CGP.common.range.view.CompositeRangeFieldContainer',
    'CGP.common.range.view.InnerFunctionGridCombo',
    'CGP.common.range.view.SuperRangeForm'
])
Ext.define('CGP.common.range.view.SimpleConstraintRangeForm', {
    extend: 'CGP.common.range.view.SuperRangeForm',
    alias: 'widget.simple_constraint_range_form',
    initComponent: function () {
        var me = this;
        var contentAttributeStore = me.contentAttributeStore;
        var skuAttribute = me.skuAttribute;
        me.items = [
            {
                xtype: 'hiddenfield',
                itemId: '_id',
                name: '_id'
            },
            {
                xtype: 'hiddenfield',
                itemId: 'constraintId',
                name: 'constraintId'
            },
            {
                xtype: 'checkbox',
                fieldLabel: '是否取反',
                name: 'isInclude',
                itemId: 'isInclude',
                width: 450,
                tipInfo: '勾选代表使用当前区间范围外的数据,不勾选表示当前区间范围内数据',
                diyGetValue: function () {
                    return !this.getValue();
                },
                diySetValue: function (data) {
                    if (Ext.isEmpty(data)) {
                        this.setValue(false);
                    } else {
                        this.setValue(!data);
                    }
                }
            },
            {
                xtype: 'conditionfieldv3',
                name: 'executeCondition',
                itemId: 'executeCondition',
                width: 450,
                fieldLabel: '条件',
                allowBlank: true,
                contentAttributeStore: contentAttributeStore
            },
            {
                xtype: 'textarea',
                name: 'description',
                itemId: 'description',
                fieldLabel: '描述'
            },
            {
                xtype: 'radiogroup',
                fieldLabel: '类型',
                name: 'clazz',
                itemId: 'clazz',
                columns: 3,
                defaults: {
                    width: 100,
                },
                items: [
                    {
                        boxLabel: '固定值',
                        name: 'value',
                        checked: true,
                        inputValue: 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.FixedConstraintRangeDTO'
                    },

                    {
                        boxLabel: '动态值',
                        name: 'value',
                        inputValue: 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.DynamicConstraintRangeDTO'
                    },

                    {
                        boxLabel: '自定义表达式',
                        name: 'value',
                        inputValue: 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CustomConstraintRangeDTO'
                    },

                    {
                        boxLabel: '组合范围',
                        name: 'value',
                        inputValue: 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CompositeContinusRangeDTO'
                    },
                    {
                        boxLabel: '内置函数',
                        name: 'value',
                        inputValue: 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.BuildInFuncConstraintRangeDTO',
                    }
                ],
                diyGetValue: function () {
                    var obj = this.getValue();
                    return obj.value;
                },
                listeners: {
                    change: function (field, newValue, oldValue) {
                        var single = field.ownerCt.getComponent('single');
                        var composite = field.ownerCt.getComponent('composite');
                        var innerFunction = field.ownerCt.getComponent('innerFunction');
                        var arr = [single, composite, innerFunction];
                        single.getComponent('range_number').getComponent('clazz').setValue({
                            value: newValue?.value
                        });
                        arr.map(function (item) {
                            if (Ext.Array.contains([
                                'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.FixedConstraintRangeDTO',
                                'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.DynamicConstraintRangeDTO',
                                'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CustomConstraintRangeDTO'
                            ], newValue?.value)) {
                                item.setDisabled(!(item?.itemId == 'single'));
                                item.setVisible(item?.itemId == 'single');
                            } else if (newValue?.value == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CompositeContinusRangeDTO') {
                                item.setDisabled(!(item?.itemId == 'composite'));
                                item.setVisible(item?.itemId == 'composite');
                            } else if (newValue?.value == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.BuildInFuncConstraintRangeDTO') {
                                item.setDisabled(!(item?.itemId == 'innerFunction'));
                                item.setVisible(item?.itemId == 'innerFunction');
                            }
                        });
                    }
                }
            },
            {
                xtype: 'simple_range_fieldcontainer',
                name: 'range',
                itemId: 'single',
                skuAttribute: skuAttribute,
                contentAttributeStore: contentAttributeStore
            },
            {
                xtype: 'composite_range_fieldcontainer',
                itemId: 'composite',
                name: 'range',
                hidden: true,
                disabled: true,
                skuAttribute: skuAttribute,
                contentAttributeStore: contentAttributeStore
            },
            {
                xtype: 'inner_function_gridcombo',
                fieldLabel: '内置程序',
                hidden: true,
                disabled: true,
                itemId: 'innerFunction',
                name: 'customFunctionCode',
                skuAttribute: skuAttribute,
                contentAttributeStore: contentAttributeStore
            },
        ];
        me.callParent();
    },
    diySetValue: function (data) {
        var me = this;
        var transform = function (data) {
            var result = {
                '_id': data._id,
                "isInclude": data.isInclude,
                constraintId: data.constraintId,
                "executeCondition": data.executeCondition,
                "description": data.description,
                "clazz": data.clazz,
            };
            var leftOpen = ['>', '(min,max)', '(min,max]'];
            var rightOpen = ['<', '(min,max)', '[min,max)'];
            if (data.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.FixedConstraintRangeDTO') {
                result.range = {
                    "clazz": data.clazz,
                    "parent": null,
                    "isInclude": null,
                    "min": data.min,
                    "leftOpen": Ext.Array.contains(leftOpen, data.leftOpen),
                    "max": data.max,
                    "rightOpen": Ext.Array.contains(rightOpen, data.rightOpen),
                };
            } else if (data.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.DynamicConstraintRangeDTO') {
                result.range = {
                    "clazz": data.clazz,
                    "parent": null,
                    "isInclude": null,
                    "minExp": data.minExp,
                    "leftOpen": Ext.Array.contains(leftOpen, data.leftOpen),
                    "maxExp": data.maxExp,
                    "rightOpen": Ext.Array.contains(rightOpen, data.rightOpen),
                };
            } else if (data.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CustomConstraintRangeDTO') {
                result.range = {
                    "clazz": data.clazz,
                    "parent": null,
                    "isInclude": null,
                    "rangeExpression": data.rangeEx
                };
            } else if (data.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.MultiAttributeOptionRangeDTO') {
                result.range = {
                    "clazz": data.clazz,
                    "parent": null,
                    "isInclude": null,
                    "options": data.attributeOptions
                };
            } else if (data.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.BuildInFuncConstraintRangeDTO') {
                result.customFunctionCode = data.customFunctionCode;
            } else if (data.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CompositeContinusRangeDTO') {
                var children = [];
                data.ranges.map(function (item) {
                    var localData = transform(item);
                    children.push(localData.range)
                })
                result.range = {
                    "clazz": data.clazz,
                    "mergeStrategy": data.mergeStrategy,
                    "children": children
                };
            }
            return result;
        }
        me.setValue(transform(data));
    },
    diyGetValue: function () {
        var me = this;
        var data = me.getValue();
        var controller = Ext.create('CGP.common.condition.controller.Controller', {
            contentAttributeStore: me.contentAttributeStore
        });
        var conditionExp = data.executeCondition ? controller.conditionDTOToDomain('expression', data.executeCondition, "Boolean") : null;
        var getOperation = function (data) {
            var operation = '';
            if (!Ext.isEmpty(data.min) && !Ext.isEmpty(data.max)) {//最大最小都有
                if (data.leftOpen == false && data.rightOpen == false) {
                    operation = '[min,max]';
                } else if (data.leftOpen == true && data.rightOpen == false) {
                    operation = '(min,max]';
                } else if (data.leftOpen == true && data.rightOpen == true) {
                    operation = '(min,max)';
                } else if (data.leftOpen == false && data.rightOpen == true) {
                    operation = '[min,max)';
                }
            } else {
                if (!Ext.isEmpty(data.min) && data.leftOpen == false) {
                    operation = '>=';
                } else if (!Ext.isEmpty(data.min) && data.leftOpen == true) {
                    operation = '>';
                } else if (!Ext.isEmpty(data.max) && data.rightOpen == false) {
                    operation = '<=';
                } else if (!Ext.isEmpty(data.max) && data.rightOpen == true) {
                    operation = '<';
                }
            }
            return operation;
        };
        var transform = function (data) {
            var result = {
                _id: data._id,
                clazz: data.clazz,
                description: data.description,
                constraintId: data.constraintId,//range在那个约束上
                executeCondition: data.executeCondition,//执行条件
                isInclude: data.isInclude,//是否包含
                order: data.order,
            };
            if (data.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.FixedConstraintRangeDTO') {
                var operation = getOperation(data.range);
                result = Ext.Object.merge(result, {
                    operator: operation,//区间符号<= (] []
                    min: data.range.min,
                    max: data.range.max,
                });
                result.domain = {
                    executeCondition: conditionExp,//条件
                    isInclude: data.isInclude,
                    order: '',
                    range: {
                        min: data.range.min,
                        max: data.range.max,
                        leftOpen: data.range.leftOpen,
                        rightOpen: data.range.rightOpen,
                    },
                    customFunctionCode: '',
                    clazz: 'com.qpp.cgp.domain.product.attribute.constraintV2.constraintRange.simple.range.continus.SimpleContinusRange',
                };
            } else if (data.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.DynamicConstraintRangeDTO') {
                var operation = getOperation(data.range);
                result = Ext.Object.merge(result, {
                    operator: operation,//区间符号<= (] []
                    minExp: data.range.minExp,
                    maxExp: data.range.maxExp,
                });
                result.domain = {
                    executeCondition: conditionExp,//条件
                    isInclude: data.isInclude,
                    order: '',
                    range: {
                        "minExp": data.range.minExp ? {
                            "clazz": "com.qpp.cgp.expression.Expression",
                            "expression": data.range.minExp,
                            "expressionEngine": "JavaScript",
                            "resultType": "Number"
                        } : null,
                        "leftOpen": data.range.leftOpen,
                        "maxExp": data.range.maxExp ? {
                            "clazz": "com.qpp.cgp.expression.Expression",
                            "expression": data.range.maxExp,
                            "expressionEngine": "JavaScript",
                            "resultType": "Number"
                        } : null,
                        "rightOpen": data.range.rightOpen,
                    },
                    customFunctionCode: '',
                    clazz: 'com.qpp.cgp.domain.product.attribute.constraintV2.constraintRange.simple.range.continus.SimpleContinusRange',
                };
            } else if (data.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CustomConstraintRangeDTO') {
                result.rangeEx = data.range.rangeExpression;
                result.domain = {
                    clazz: 'com.qpp.cgp.domain.product.attribute.constraintV2.constraintRange.simple.range.continus.SimpleContinusRange',
                    parent: null,
                    executeCondition: conditionExp,//条件
                    isInclude: data.isInclude,
                    order: '',
                    rangeExpression: {
                        "clazz": "com.qpp.cgp.expression.Expression",
                        "expression": data.range.rangeExpression,
                        "expressionEngine": "JavaScript",
                        "resultType": "Number"
                    }
                };
            } else if (data.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.MultiAttributeOptionRangeDTO') {
                result.attributeOptions = data.attributeOptions;
                result.domain = {
                    clazz: 'com.qpp.cgp.domain.product.attribute.constraintV2.constraintRange.simple.range.continus.SimpleContinusRange',
                    parent: null,
                    executeCondition: conditionExp,//条件
                    isInclude: data.isInclude,
                    order: '',
                    rangeExpression: {
                        "clazz": "com.qpp.cgp.expression.Expression",
                        "expression": data.range.rangeExpression,
                        "expressionEngine": "JavaScript",
                        "resultType": "Number"
                    }
                };
            } else if (data.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.BuildInFuncConstraintRangeDTO') {
                result.customFunctionCode = data.customFunctionCode;
                result.domain = {
                    clazz: 'com.qpp.cgp.domain.product.attribute.constraintV2.constraintRange.simple.range.continus.SimpleContinusRange',
                    parent: null,
                    executeCondition: conditionExp,//条件
                    isInclude: data.isInclude,
                    order: '',
                    customFunctionCode: data.customFunctionCode
                };
            } else if (data.clazz == 'com.qpp.cgp.dto.product.attribute.constraintV2.constraintRange.simple.continus.CompositeContinusRangeDTO') {
                result.ranges = Ext.clone(data.range.children);
                result.mergeStrategy = data.range.mergeStrategy;
                var ranges = [];
                data.range.children.map(function (item) {
                    var localData = transform({
                        clazz: item.clazz,
                        range: item
                    });
                    ranges.push(localData);
                });
                result.domain = {
                    clazz: 'com.qpp.cgp.domain.product.attribute.constraintV2.constraintRange.simple.range.continus.SimpleContinusRange',
                    parent: null,
                    executeCondition: conditionExp,//条件
                    isInclude: data.isInclude,
                    order: '',
                    mergeStrategy: data.range.mergeStrategy,
                    ranges: ranges
                };
            }
            return result;
        }
        return transform(data);
    }
})