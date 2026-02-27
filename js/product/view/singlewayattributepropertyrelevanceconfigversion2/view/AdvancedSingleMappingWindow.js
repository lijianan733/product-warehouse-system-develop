/**
 * Created by nan on 2019/10/28.
 * 单向属性映射的高级配置的弹窗
 *
 */
Ext.define('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.AdvancedSingleMappingWindow', {
    extend: 'Ext.window.Window',
    title: i18n.getKey('条件单向属性映射'),
    productId: null,
    modal: true,
    constrain: true,
    createOrEdit: null,
    grid: null,
    layout: 'fit',
    record: null,
    data: null,
    clazz: null,
    skuAttributeStore: null,
    mode: 'skuAttribute',//skuAttribute group 被影响数据是属性还是分组
    controller: Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.controller.Controller'),
    requires: [
        'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.condition.ConditionFieldSet',
        'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.BaseConfigOfAttributeMappingFieldSet',
        'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.MappingRuleGridFieldSet'
    ],
    refreshData: function (data) {
        var me = this;
        if (data) {
            me.data = data;
            var form = me.getComponent('form');
            var conditionFieldSet = form.getComponent('conditionFieldSet');
            var baseConfigOfAttributeMappingFieldSet = form.getComponent('baseConfigOfAttributeMappingFieldSet');
            var mappingRuleGridFieldSet = form.getComponent('mappingRuleGridFieldSet');
            me.setLoading(true);
            me.suspendLayouts();
            var setValue = function () {
                conditionFieldSet.setValue(data.executeCondition);
                baseConfigOfAttributeMappingFieldSet.setValue(data);
                mappingRuleGridFieldSet.setValue(data.mappingRules);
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
        }
    },
    initComponent: function () {
        var me = this;
        me.clazz = me.grid.ownerCt.clazz;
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
                        margin: '20 50 20 50',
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
                        margin: '20 0 25 50',
                        record: me.record,
                        skuAttributeStore: me.skuAttributeStore,
                        itemId: 'baseConfigOfAttributeMappingFieldSet',
                        productId: me.productId,
                        mode: me.mode,//skuAttribute group 被影响数据是属性还是分组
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
                            afterrender: function () {
                                var me = this;
                                var mappingRuleGridFieldSet = me.ownerCt.getComponent('mappingRuleGridFieldSet');
                                if (me.mode == 'skuAttribute') {
                                    var outSkuAttributes = me.getComponent('outSkuAttributeIds');
                                    outSkuAttributes.on('change', function (field, newValue, oldValue) {
                                        if (!Ext.Object.isEmpty(newValue)) {
                                            mappingRuleGridFieldSet.show();
                                            mappingRuleGridFieldSet.setDisabled(false);
                                        }
                                    });
                                } else if (me.mode == 'group') {
                                    var outGroups = me.getComponent('outGroups');
                                    outGroups.on('change', function (field, newValue, oldValue) {
                                        if (!Ext.Object.isEmpty(newValue)) {
                                            mappingRuleGridFieldSet.show();
                                            mappingRuleGridFieldSet.setDisabled(false);
                                        }
                                    });
                                }
                            }
                        }
                    }),
                    Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.MappingRuleGridFieldSet', {
                        title: i18n.getKey('规则列表'),
                        width: 900,
                        margin: '0 50 25 50',
                        hidden: true,
                        disabled: true,
                        itemId: 'mappingRuleGridFieldSet',
                        skuAttributeStore: me.skuAttributeStore,
                        productId: me.productId,
                        tipText: '现在开放了对规则列表的限制，当前逻辑为：被影响属性，被影响分组,可以添加新的选中项，但是需要自行清空列表重新配置；' +
                            '</n>如果是删除被影响属性和被影响分组的选中项，可以自行修改规则列表中每条记录，删除对应的配置',
                        mode: me.mode,//skuAttribute group 被影响数据是属性还是分组
                        showModifyTag: function (data) {
                            var me = this;
                            var tipInfoArr = ['属性修改影响了该配置'];
                            JSFieldSetAddModifyInfo.apply(me, [data?.mappingRules, tipInfoArr]);
                        },
                        listeners: {
                            afterrender: function () {
                                var me = this;
                                var mappingRuleGrid = me.items.items[0];
                                var mappingRuleGridStore = me.items.items[0].store;
                                mappingRuleGridStore.on('datachanged', function (field) {
                                    if (mappingRuleGridStore.getCount() > 0) {
                                        mappingRuleGrid.elseConditionRuleRecord = null;
                                        for (var i = 0; i < mappingRuleGridStore.getCount(); i++) {
                                            var record = mappingRuleGridStore.getAt(i);
                                            if (record.raw.input && record.raw.input.conditionType == 'else') {
                                                mappingRuleGrid.elseConditionRuleRecord = record;
                                                break;
                                            }
                                        }
                                    } else {
                                        mappingRuleGrid.elseConditionRuleRecord = null;
                                    }
                                })
                            }
                        }
                    })
                ]
            }
        ];
        me.bbar = [
            '->',
            {
                xtype: 'button',
                text: i18n.getKey('confirm'),
                iconCls: 'icon_agree',
                itemId: 'saveBtn',
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    var form = win.getComponent('form');
                    var conditionFieldSet = form.getComponent('conditionFieldSet');
                    var baseConfigOfAttributeMappingFieldSet = form.getComponent('baseConfigOfAttributeMappingFieldSet');
                    var mappingRuleGridFieldSet = form.getComponent('mappingRuleGridFieldSet');
                    if (form.isValid() & conditionFieldSet.isValid()) {
                        if (mappingRuleGridFieldSet.isValid()) {
                            var baseInfo = baseConfigOfAttributeMappingFieldSet.getValue();
                            var result = Ext.Object.merge({
                                _id: win.data?._id,
                                executeCondition: conditionFieldSet.getValue(),
                                mappingRules: mappingRuleGridFieldSet.getValue(),
                                inSkuAttributes: [],
                                inSkuAttributeIds: [],
                                outSkuAttributes: [],
                                outSkuAttributeIds: [],
                                description: '',
                                clazz: win.clazz,//列表的clazz
                                productId: win.productId
                            }, baseInfo);
                            for (var i = 0; i < result.inSkuAttributes.length; i++) {
                                result.inSkuAttributeIds.push(result.inSkuAttributes[i].id)
                            }
                            for (var i = 0; i < result.outSkuAttributes.length; i++) {
                                result.outSkuAttributeIds.push(result.outSkuAttributes[i].id)
                            }
                            var attributePropertyDtoTransformController = Ext.create('CGP.product.controller.AttributePropertyDtoTransformController');
                            var attributeMappingDomain = attributePropertyDtoTransformController.dealOneWayAttributeMapping(result);
                            result.attributeMappingDomain = attributeMappingDomain;
                            win.controller.saveData(result, win, win.grid);

                        } else {
                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('规则列表不允许为空'));
                        }
                    }
                }
            },
            {
                xtype: 'button',
                text: i18n.getKey('cancel'),
                iconCls: 'icon_cancel',
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    win.close();
                }
            }
        ];
        me.callParent();
    }
})
