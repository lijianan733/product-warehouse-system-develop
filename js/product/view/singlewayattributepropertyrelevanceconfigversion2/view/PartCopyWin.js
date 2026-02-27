/**
 * @Description:
 * @author nan
 * @date 2024/2/5
 */
Ext.define('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.PartCopyWin', {
    extend: 'Ext.window.Window',
    title: i18n.getKey('变更复制')+'<font color="black"> (在当前步骤,无需为被影响属性赋值,但需要在复制完成后,根据需求,再自行进行赋值操作)</font>',
    modal: true,
    constrain: true,
    layout: 'fit',
    record: null,
    grid: null,
    productId: null,
    skuAttributeStore: null,
    controller: Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.controller.Controller'),
    requires: [
        'CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.BaseConfigOfAttributeMappingFieldSet',
    ],
    sourceData: null,//复制前的数据
    refreshData: function (data) {
        var me = this;
        if (Ext.isEmpty(data)) {
            return;
        }
        me.sourceData = Ext.clone(data);
        var form = me.getComponent('form');
        var baseConfigOfAttributeMappingFieldSet = form.getComponent('baseConfigOfAttributeMappingFieldSet');
        me.setLoading(true);
        me.suspendLayouts();
        var setValue = function () {
            baseConfigOfAttributeMappingFieldSet.setValue(data);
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
        me.items = [
            {
                xtype: 'form',
                itemId: 'form',
                border: false,
                width: 1100,
                maxHeight: 600,
                layout: {
                    type: 'vbox'
                },
                items: [
                    Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.BaseConfigOfAttributeMappingFieldSet', {
                        title: i18n.getKey('映射基本配置'),
                        width: '100%',
                        margin: '5 25',
                        record: me.record,
                        skuAttributeStore: me.skuAttributeStore,
                        itemId: 'baseConfigOfAttributeMappingFieldSet',
                        productId: me.productId,
                        name: 'baseInfo',
                        listeners: {
                            outSkuAttributesChange: function (field, newValue, oldValue) {
                                var me = this;
                                var form = this.ownerCt;
                                var effectedAttributes = form.getComponent('effectedAttributesFieldSet');
                                var attrs = field.getArrayValue();
                                var data = attrs.map(function (item) {
                                    return {
                                        data: [],
                                        skuAttribute: item
                                    };
                                });
                                effectedAttributes.setValue(data);
                                console.log(arguments);
                            }
                        }
                    }),
                    Ext.create('CGP.product.view.singlewayattributepropertyrelevanceconfigversion2.view.ConstraintOfAttributePropertyArrayFieldSet', {
                        title: i18n.getKey('被影响属性'),
                        layout: {
                            type: 'table',
                            columns: 2
                        },
                        width: '100%',
                        margin: '5 25',
                        flex: 1,
                        productId: me.productId,
                        isCanAddOrDelete: true,
                        itemId: 'effectedAttributesFieldSet',
                        name: 'outputs',
                        isHideValue: true,
                        rightAttributes: me.rightAttributes,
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
                    var win = btn.ownerCt.ownerCt
                    var form = win.getComponent('form');
                    if (form.isValid()) {//两个都运行
                        var data = {};
                        var items = me.down('form').items.items;
                        for (var item of items) {
                            data[item.name] = item.getValue();
                        }
                        var result = data.baseInfo;
                        result.replacePropertyPaths = [];
                        var outputs = data.outputs;
                        outputs.map(function (output) {
                            var outputData = output.data;
                            outputData.map(function (outputDataItem) {
                                result.replacePropertyPaths.push(outputDataItem.propertyPath);
                            });
                        });
                        result.inSkuAttributeIds = result.inSkuAttributes.map(function (item) {
                            return item.id;
                        });
                        result.outSkuAttributeIds = result.outSkuAttributes.map(function (item) {
                            return item.id;
                        });
                        Ext.Object.merge(win.sourceData, result);
                        win.sourceData.clazz = 'com.qpp.cgp.dto.product.config.design.attribute.mapping.ConditionOneWayValueMappingReplaceDTO';
                        win.controller.partCopy(win.record, win.grid, win.productId, win.skuAttributeStore, win.sourceData, win);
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
});

