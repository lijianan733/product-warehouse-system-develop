/**
 * Created by nan on 2019/10/22.
 * 通用的前置条件组件，有产品的profile,和产品的属性值判断
 * 可选的属性过滤掉非连续值的属性,过滤掉自己这个属性，现在又不需要过滤
 */
Ext.Loader.syncRequire([
    'CGP.common.condition.NormalExpressionTextarea'
]);
Ext.define('CGP.product.view.managerskuattribute.skuattributeconstrainterversion2.view.CalculateExpressionValueConfigFieldSet', {
    extend: 'CGP.product.view.managerskuattribute.skuattributeconstrainterversion2.view.DiyFieldSet',
    alias: 'widget.calculateexpressionvalueconfigfieldset',
    createOrEdit: 'create',//新建时就有同时创建作用于其他属性的约束的功能
    productAttributeStore: null,
    productId: null,
    skuAttributeId: null,//配置约束的skuAttribute
    initComponent: function () {
        var me = this;
        var productAttributeStore = me.productAttributeStore = Ext.create('Ext.data.Store', {
            autoLoad: true,
            fields: [
                {
                    name: 'id',
                    type: 'int'
                },
                'displayName',
                'inputType',
                {
                    name: 'showName',
                    convert: function (value, record) {

                        return record.data.displayName + '(' + record.getId() + ')'
                    }
                }
            ],
            proxy: {
                type: 'attribute_version_rest',
                url: adminPath + 'api/products/configurable/' + me.productId + '/skuAttributes',
                reader: {
                    type: 'json',
                    root: 'data'
                }
            },
            listeners: {
                load: function (store, record) {//过滤掉非连续值的属性,过滤掉自己这个属性
                    store.filterBy(function (item) {
                        /*if (Ext.Array.contains(['DropList', 'CheckBox', 'RadioButtons', 'Color'], item.raw.attribute.inputType)) {//过滤掉离散型属性
                            return false;
                        }*/
                        if (item.raw.id == me.skuAttributeId) {//过滤掉自己这个属性
                            return false;
                        }
                        return true;
                    })
                }
            }
        });
        me.items = [{
            xtype: 'errorstrickform',
            border: false,
            defaults: {
                width: 400,
                margin: '5 25'
            },
            autoScroll: true,
            items: [
                {
                    fieldLabel: i18n.getKey('description'),
                    xtype: 'textfield',
                    allowBlank: false,
                    name: 'description'
                },
                {
                    xtype: 'hiddenfield',
                    itemId: 'inSkuAttributeIds',
                    name: 'inSkuAttributeIds',
                    diyGetValue: function () {
                        return this.rawData || [];
                    },
                    diySetValue: function (data) {
                        this.rawData = data;
                    }
                },
                {
                    xtype: 'combo',
                    displayField: 'display',
                    valueField: 'value',
                    editable: false,
                    allowBlank: false,
                    fieldLabel: i18n.getKey('该属性的值范围'),
                    matchFieldWidth: false,
                    value: '==',
                    name: 'operator',
                    listConfig: {
                        itemTpl: Ext.create('Ext.XTemplate',
                            '<div title="{title}" ext:qtitle="title" ext:qtip="{display} : {display} tip" >{display}</div>'),
                    },
                    store: Ext.create('Ext.data.Store', {
                        fields: [
                            'display',
                            'value',
                            'title'
                        ],
                        data: [
                            {
                                display: '=',
                                value: '=='
                            },
                            {
                                display: '<',
                                value: '<'
                            },
                            {
                                display: '>',
                                value: '>'
                            },
                            {
                                display: '<=',
                                value: '<='
                            },
                            {
                                display: '>=',
                                value: '>='
                            },
                            {
                                display: '!=',
                                value: '!='
                            },
                            {
                                display: '[min,max]',
                                value: '[min,max]',
                                title: 'min<=属性值<=max'
                            }, {
                                display: '[min,max)',
                                value: '[min,max)',
                                title: 'min<=属性值<max'
                            }, {
                                display: '(min,max)',
                                value: '(min,max)',
                                title: 'min<属性值<max'
                            }, {
                                display: '(min,max]',
                                value: '(min,max]',
                                title: 'min<属性值<=max'
                            }
                        ]
                    }),
                    listeners: {
                        change: function (field, newValue, oldValue) {
                            var minExpression = field.ownerCt.getComponent('minExpression');
                            var maxExpression = field.ownerCt.getComponent('maxExpression');
                            if (Ext.Array.contains(['[min,max]', '[min,max)', '(min,max)', '(min,max]'], newValue)) {
                                maxExpression.show();
                                minExpression.setFieldLabel('最小值计算公式')
                                maxExpression.setDisabled(false);

                            } else {
                                maxExpression.hide();
                                minExpression.setFieldLabel('计算公式')
                                maxExpression.setDisabled(true);

                            }
                        }
                    }
                },
                {
                    xtype: 'normal_expression_textarea',
                    allowBlank: false,
                    name: 'minExpression',
                    width: '100%',
                    itemId: 'minExpression',
                    fieldLabel: i18n.getKey('值计算公式'),
                },
                {
                    xtype: 'normal_expression_textarea',
                    allowBlank: false,
                    hidden: true,
                    disabled: true,
                    width: '100%',
                    name: 'maxExpression',
                    itemId: 'maxExpression',
                    fieldLabel: i18n.getKey('最大值计算公式'),
                },
                {
                    xtype: 'normal_expression_textarea',
                    fieldLabel: i18n.getKey('错误提示信息模板'),
                    name: 'promptTemplate',
                    width: '100%',
                    allowBlank: false,
                }
            ]
        }];
        me.callParent();
    },
    getValue: function () {
        var me = this;
        var result = me.items.items[0].getValue();
        result.clazz = 'com.qpp.cgp.domain.attributeconstraint.single.CalculateExpressionValueConstraint';
        result.executeCondition = null;
        result.skuAttributeId = me.skuAttributeId;
        result.skuAttribute = me.skuAttribute;
        var inSkuAttributeIds = [];
        var inSkuAttributes = [];
        for (var i = 0; i < result.inSkuAttributeIds.length; i++) {
            var skuAttribute = me.productAttributeStore.findRecord('id', result.inSkuAttributeIds[i]).raw;
            inSkuAttributes.push(skuAttribute);
        }
        result.inSkuAttributes = inSkuAttributes;
        console.log(result);
        return result;
    },
    setValue: function (data) {
        if (Ext.Object.isEmpty(data)) {
            return;
        } else {
            var me = this;
            var form = me.items.items[0];
            console.log(data)
            for (var i = 0; i < form.items.items.length; i++) {
                var field = form.items.items[i];
                var value = data[field.getName()];
                if (!Ext.isEmpty(value)) {
                    field.diySetValue ? field.diySetValue(value) : field.setValue(value);
                }
            }
        }
    }
})
