/**
 * Created by nan on 2019/11/18.
 * 连续值的计算表达式约束
 */
Ext.define('CGP.product.view.managerskuattribute.skuattributeconstrainterversion2.view.CalculateExpressionValueConstraintWindow', {
    extend: 'Ext.window.Window',
    modal: true,
    width: 1000,
    height: 800,
    maximizable: true,
    autoScroll: true,
    constrain: true,
    record: null,
    productId: null,
    skuAttribute: null,
    skuAttributeId: null,
    grid: null,
    createOrEdit: 'create',
    requires: [
        'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.condition.ConditionFieldSet',
        'CGP.product.view.managerskuattribute.skuattributeconstrainterversion2.view.CalculateExpressionValueConfigFieldSet'
    ],
    isLock: false,
    controller: Ext.create('CGP.product.view.managerskuattribute.skuattributeconstrainterversion2.controller.Controller'),
    refreshData: function (data) {
        if (Ext.isEmpty(data)) {
            return;
        }
        var me = this;
        if (me.rendered) {
            var conditionFieldSet = me.items.items[0].getComponent('conditionFieldSet');
            var calculateExpressionValueConfigFieldSet = me.items.items[0].getComponent('calculateExpressionValueConfigFieldSet');
            conditionFieldSet.setValue(data.executeCondition);
            calculateExpressionValueConfigFieldSet.setValue(data)
        } else {
            me.on('afterrender', function () {
                    var conditionFieldSet = me.items.items[0].getComponent('conditionFieldSet');
                    var calculateExpressionValueConfigFieldSet = me.items.items[0].getComponent('calculateExpressionValueConfigFieldSet');
                    conditionFieldSet.setValue(data.executeCondition);
                    calculateExpressionValueConfigFieldSet.setValue(data)
                },
                me,
                {
                    single: true
                })
        }
    },
    initComponent: function () {
        var me = this;
        me.title = 'Sku属性(' + me.skuAttributeId + ')' + i18n.getKey('范围约束(计算公式)');
        me.items = [
            {
                xtype: 'form',
                border: false,
                items: [
                    {
                        xtype: 'conditionfieldset',
                        title: i18n.getKey('condition'),
                        itemId: 'conditionFieldSet',
                        productId: me.productId,
                        width: '90%',
                    },
                    {
                        xtype: 'calculateexpressionvalueconfigfieldset',
                        title: '配置信息',
                        itemId: 'calculateExpressionValueConfigFieldSet',
                        productId: me.productId,
                        createOrEdit: me.createOrEdit,
                        skuAttributeId: me.skuAttributeId,
                        width: '90%',
                    }
                ]
            }
        ];
        me.bbar = [
            '->',
            {
                xtype: 'button',
                text: i18n.getKey('confirm'),
                iconCls: 'icon_save',
                disabled: me.isLock,
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    var form = win.items.items[0];
                    if (form.isValid() & form.items.items[0].isValid()) {
                        var executeCondition = form.items.items[0].getValue();
                        var singleAttributeConstraint = form.items.items[1].getValue();
                        singleAttributeConstraint.executeCondition = executeCondition;
                        console.log(singleAttributeConstraint);
                        var data = singleAttributeConstraint;
                        win.controller.createOrEditCalculateContinuousConstraint(singleAttributeConstraint, win.createOrEdit, win.record, win.grid, win);
                    }
                }
            },
            {
                xtype: 'button',
                text: i18n.getKey('cancel'),
                iconCls: 'icon_cancel',
                handler: function (btn) {
                    btn.ownerCt.ownerCt.close();
                }
            }
        ];

        me.callParent();
    },
})
