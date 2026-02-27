/**
 * Created by nan on 2019/10/28.
 * 表达式单向属性映射
 *
 */
Ext.define('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.ExpressionSingleMappingWindow', {
    extend: 'Ext.window.Window',
    title: i18n.getKey('表达式单向属性映射'),
    productId: null,
    modal: true,
    constrain: true,
    createOrEdit: null,
    grid: null,//管理页
    layout: 'fit',
    record: null,
    data: null,//传入的数据
    skuAttributeStore: null,
    controller: Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.controller.Controller'),
    requires: [
        'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.condition.ConditionFieldSet',
        'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.BaseConfigOfAttributeMappingFieldSet',
        'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.MappingRuleGridFieldSet',
        'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.ExpressionRuleFieldSet'
    ],
    refreshData: function (data) {
        var me = this;
        if (Ext.isEmpty(data)) {
            return;
        }
        if (data) {
            me.data = data;
            me.title = i18n.getKey('edit') + i18n.getKey('表达式单向属性值映射') + '<' + data._id + '>';
        }
        var form = me.getComponent('form');
        var conditionFieldSet = form.getComponent('conditionFieldSet');
        var baseConfigOfAttributeMappingFieldSet = form.getComponent('baseConfigOfAttributeMappingFieldSet');
        var expression_rule_fieldset = form.getComponent('expression_rule_fieldset');
        me.setLoading(true);
        me.suspendLayouts();
        var setValue = function () {
            conditionFieldSet.setValue(data.executeCondition);
            baseConfigOfAttributeMappingFieldSet.setValue(data);
            expression_rule_fieldset.setValue(data.outputs);
            me.resumeLayouts();
            me.doLayout();
            setTimeout(function () {
                me.setLoading(false);
            }, 2000);
        };
        if (me.rendered) {
            setValue();
        } else {
            me.on('afterrender', setValue,
                me,
                {
                    single: true
                })
        }
    },
    initComponent: function () {
        var me = this;
        var attributeStore = Ext.create('Ext.data.Store', {
            model: 'CGP.product.view.managerskuattribute.model.SkuAttribute',
            proxy: {
                type: 'memory'
            },
            data: [],
        });
        me.items = [
            {
                xtype: 'form',
                itemId: 'form',
                border: false,
                scroll: 'vertical',
                bodyStyle: 'overflow-x:hidden;overflow-y:auto',
                maxHeight: 600,
                items: [
                    {
                        xtype: 'conditionfieldset',
                        title: i18n.getKey('映射运行条件'),
                        width: 900,
                        itemId: 'conditionFieldSet',
                        margin: '10 50 10 50',
                        productId: me.productId,
                        tipText: '提示信息',
                        showModifyTag: function (data) {
                            var modifyInfo = data.executeCondition;
                            var tipInfoArr = JSBuildModifyTipInfo(modifyInfo);
                            JSFieldSetAddModifyInfo.apply(me, [modifyInfo, tipInfoArr]);
                        }
                    },
                    Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.BaseConfigOfAttributeMappingFieldSet', {
                        title: i18n.getKey('映射基本配置'),
                        width: 900,
                        margin: '20 50 25 50',
                        record: me.record,
                        skuAttributeStore: me.skuAttributeStore,
                        itemId: 'baseConfigOfAttributeMappingFieldSet',
                        productId: me.productId,
                        showModifyTag: function (data) {
                            var modifyInfo = {
                                inSkuAttributeIds: data.inSkuAttributeIds,
                                outSkuAttributeIds: data.outSkuAttributeIds,
                                attributePropertyPath: data.attributePropertyPath
                            };
                            var tipInfoArr = JSBuildModifyTipInfo(modifyInfo);
                            JSFieldSetAddModifyInfo.apply(me, [modifyInfo, tipInfoArr]);
                        },
                        listeners: {
                            outSkuAttributesChange: function (field, newValue, oldValue) {
                                var me = this;
                                var attrs = field.getArrayValue();
                                attributeStore.proxy.data = attrs;
                                attributeStore.load();
                                console.log(arguments);
                                var expression_rule_fieldset = me.ownerCt.getComponent('expression_rule_fieldset');
                                var grid = expression_rule_fieldset.getComponent('grid');
                                grid.setDisabled(attrs.length == 0);
                            }
                        }
                    }),
                    {
                        xtype: 'expression_rule_fieldset',
                        title: '属性-表达式赋值',
                        width: 900,
                        outSkuAttributes: [],
                        attributeStore: attributeStore,
                        itemId: 'expression_rule_fieldset',
                        margin: '20 50 20 50',
                        name: 'outputs',
                        productId: me.productId,
                    }
                ]
            }
        ];
        me.bbar = {
            xtype: 'bottomtoolbar',
            saveBtnCfg: {
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    var form = win.getComponent('form');
                    var conditionFieldSet = form.getComponent('conditionFieldSet');
                    var baseConfigOfAttributeMappingFieldSet = form.getComponent('baseConfigOfAttributeMappingFieldSet');
                    var expression_rule_fieldset = form.getComponent('expression_rule_fieldset');
                    if (form.isValid() & conditionFieldSet.isValid()) {
                        if (expression_rule_fieldset.isValid()) {
                            var baseInfo = baseConfigOfAttributeMappingFieldSet.getValue();
                            var result = Ext.Object.merge(baseInfo, {
                                _id: me.data?._id,
                                executeCondition: conditionFieldSet.getValue(),
                                outputs: expression_rule_fieldset.getValue(),
                                inSkuAttributeIds: [],
                                outSkuAttributeIds: [],
                                clazz: 'com.qpp.cgp.domain.attributemapping.oneway.ExpressionConditionOneWayValueMapping',
                                productId: win.productId
                            });
                            for (var i = 0; i < result.inSkuAttributes.length; i++) {
                                result.inSkuAttributeIds.push(result.inSkuAttributes[i].id)
                            }
                            for (var i = 0; i < result.outSkuAttributes.length; i++) {
                                result.outSkuAttributeIds.push(result.outSkuAttributes[i].id)
                            }
                            var attDtoController = Ext.create('CGP.product.controller.AttributePropertyDtoTransformController');
                            result.attributeMappingDomain = attDtoController.dealOneWayAttributeMapping(result);
                            win.controller.saveData(result, win, me.grid);
                        } else {
                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('规则列表不允许为空'));
                        }
                    }
                }
            }
        };
        me.callParent();
    }
})


