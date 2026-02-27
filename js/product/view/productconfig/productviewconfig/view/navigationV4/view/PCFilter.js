/**
 * @author nan
 * @date 2025/8/26
 * @description TODO
 */

Ext.define('CGP.product.view.productconfig.productviewconfig.view.navigationV4.view.PCFilter', {
    extend: 'Ext.ux.form.field.UxFieldSet',
    alias: 'widget.pc_filter',
    layout: 'vbox',
    defaults: {
    },
    pcContextStore: null,
    title: '<font style="font-weight: bold">PC筛选规则</font>',
    legendItemConfig: {
        disabledBtn: {
            hidden: false,
            disabled: false,
            isUsable: false,//初始化时，是否是禁用
        },
    },
    getErrors: function () {
        return '该配置所有配置项必须完备';
    },
    diyGetValue: function () {
        //转换出对应的数据
        var data = this.getValue();
        if (data) {
            if (data.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.ExpressionSelectorFilter') {
                var controller = Ext.create('CGP.common.condition.controller.Controller');
                data.expression = controller.conditionDTOToDomain('expression', data.expressionDto, 'Array');
            } else if (data.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.PCIndexRangeSelectorFilter') {
                var conditionv2 = Ext.create('CGP.common.conditionv2.controller.MainController', {
                    contextStore: Ext.data.StoreManager.get('contentAttributeStore')
                });
                data.fromExpression = conditionv2.builderController(data.fromExpressionDto).generate();
                data.toExpression = conditionv2.builderController(data.toExpressionDto).generate();
            }
            return data;
        } else {
            return null;
        }

    },
    diySetValue: function (data) {
        this.setValue(data);
    },
    initComponent: function () {
        var me = this;
        var pcContextStore = me.pcContextStore;
        me.items = [
            //com.qpp.cgp.domain.product.config.view.navigation.config.v4.ExpressionSelectorFilter
            //com.qpp.cgp.domain.product.config.view.navigation.config.v4.PCIndexRangeSelectorFilter
            {
                xtype: 'combo',
                name: 'clazz',
                itemId: 'clazz',
                fieldLabel: i18n.getKey('clazz'),
                allowBlank: false,
                valueField: 'value',
                editable: false,
                tipInfo: '在根据mvt生成的一系列PC中，筛选出指定的一系列PC<br>' +
                    '注意：自定义表达式的返回值必须为数组',
                displayField: 'display',
                value: 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.ExpressionSelectorFilter',
                store: {
                    xtype: 'store',
                    fields: [
                        'value', 'display'
                    ],
                    data: [
                        {
                            value: 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.ExpressionSelectorFilter',
                            display: '自定义'
                        },
                        {
                            value: 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.PCIndexRangeSelectorFilter',
                            display: '范围区间'
                        }
                    ]
                },
                diyGetValue: function () {
                    //默认是表达式类型
                    var me = this;
                    var data = me.getValue();
                    if (data) {
                        return data;
                    } else {
                        return 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.ExpressionSelectorFilter';
                    }
                },
                listeners: {
                    change: function (field, newValue, oldValue) {
                        var me = this;
                        var fieldSet = me.ownerCt;
                        var expressionDto = fieldSet.getComponent('expressionDto');
                        var toExpressionDto = fieldSet.getComponent('toExpressionDto');
                        var fromExpressionDto = fieldSet.getComponent('fromExpressionDto');
                        var stage = false;
                        if (newValue == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.ExpressionSelectorFilter') {
                            stage = false;
                        } else {
                            stage = true;
                        }
                        expressionDto.setVisible(!stage);
                        toExpressionDto.setVisible(stage);
                        fromExpressionDto.setVisible(stage);
                        expressionDto.setDisabled(stage);
                        toExpressionDto.setDisabled(!stage);
                        fromExpressionDto.setDisabled(!stage);
                    },
                }
            },
            {
                xtype: 'expression_textarea',
                itemId: 'expressionDto',
                name: 'expressionDto',
                width: '100%',
                minHeight: 150,
                height: '100%',
                flex: 1,
                allowBlank: true,
                fieldLabel: false,
                contentAttributeStore: pcContextStore,
            },
            {
                xtype: 'key_value_field',
                width: 400,
                name: 'fromExpressionDto',
                itemId: 'fromExpressionDto',
                fieldLabel: 'from',
                hidden: true,
                disabled: true,
                isFormField: true,
                allowBlank: true,
                keyValueDTO: null,
                valueType: 'Number',
                returnType: 'ExpressionDto',//'ValueExDto' ||'ExpressionDto',
                key_to_condition_grid_config: {
                    winConfig: {
                        formConfig: {
                            valueType: 'Number',
                            selectType: 'NON',
                        }
                    },
                    contextStore: pcContextStore,
                }
            },
            {
                xtype: 'key_value_field',
                width: 400,
                name: 'toExpressionDto',
                itemId: 'toExpressionDto',
                fieldLabel: 'to',
                hidden: true,
                disabled: true,
                isFormField: true,
                allowBlank: true,
                keyValueDTO: null,
                valueType: 'Number',
                returnType: 'ExpressionDto',//'ValueExDto' ||'ExpressionDto',
                key_to_condition_grid_config: {
                    winConfig: {
                        formConfig: {
                            valueType: 'Number',
                            selectType: 'NON',
                        }
                    },
                    contextStore: pcContextStore,
                }
            }
        ];
        me.callParent();
    }
})