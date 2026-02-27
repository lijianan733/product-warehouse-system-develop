/**
 * Created by nan on 2020/3/30.
 */
Ext.Loader.syncRequire([
    'CGP.common.condition.view.ConditionFieldContainer'
])
Ext.define("CGP.product.view.productconfig.productdesignconfig.view.material_design_attribute_mapping.view.EditSpuAttributeMappingWindow", {
    extend: 'Ext.window.Window',
    modal: true,
    constrain: true,
    layout: 'fit',
    createOrEdit: 'create',
    outGrid: null,
    skuAttribute: null,
    record: null,
    gridSpecialRecord: null,
    switchUrl: path + 'ClientLibs/extjs/resources/themes/images/ux/switchType.png',

    setValue: function (data) {
        var me = this;
        var form = me.getComponent('form');
        form.items.items.forEach(function (item) {
            if (item.getName() == 'outputValue') {
                var outputValue = Ext.clone(data['outputValue']);
                if (outputValue.clazz == 'com.qpp.cgp.domain.executecondition.operation.value.FixValue') {
                    if (me.skuAttribute.rtAttributeDef.selectType == 'MULTI') {
                        var strArr = outputValue.value.replace(/\[|\]/g, '');//去除[];
                        strArr = strArr.replace(/'/g, '');//去除';
                        if (!Ext.isEmpty(strArr)) {
                            strArr = strArr.split(',');
                            outputValue.value = strArr;
                        } else {
                            outputValue.value = null;
                        }
                    }
                }
                item.setValue(outputValue);
            } else {
                item.setValue(data[item.getName()]);
            }
        })

    },
    reset: function () {
        var me = this;
        var form = me.getComponent('form');
        form.el.mask('loading..');
        setTimeout(function () {
            if (me.record) {
                me.setValue(me.record.getData());
            } else {
                me.setValue({
                    clazz: 'com.qpp.cgp.domain.product.config.material.mapping2dto.MappingRule',
                    outputValue: {
                        clazz: 'com.qpp.cgp.domain.executecondition.operation.value.FixValue',
                        value: null
                    },
                    condition: {
                        conditionType: "simple",
                        clazz: "com.qpp.cgp.domain.executecondition.InputCondition",
                        operation: {
                            operator: "AND",
                            operations: [],
                            clazz: "com.qpp.cgp.domain.executecondition.operation.LogicalOperation"
                        }
                    }
                })
            }
            form.el.unmask('loading..');
        }, 100)
    },
    initComponent: function () {
        var me = this;
        me.gridSpecialRecord = {
            else: null,
            empty: null
        };
        var controller = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.material_design_attribute_mapping.controller.Controller');
        me.title = i18n.getKey(me.createOrEdit) + i18n.getKey('spuAttributeMapping');
        var excludeAttributeValue = [];//已经添加了的属性值列表
        for (var i = 0; i < me.outGrid.store.getCount(); i++) {
            var record = me.outGrid.store.getAt(i);
            var value = record.get('outputValue').value;
            var condition = record.get('condition');
            if (value) {//固定值
                if (me.record && value == me.record.raw.outputValue.value) {
                    //不过滤掉编辑状态的原来的值
                } else {
                    excludeAttributeValue.push(me.outGrid.store.data.items[i].raw.outputValue.value);
                }
            }
            if (condition && condition.conditionType == 'else') {
                me.gridSpecialRecord.else = record;
            } else if (Ext.isEmpty(condition)) {
                me.gridSpecialRecord.empty = record;
            }
        }
        me.items = [
            {
                xtype: 'form',
                border: false,
                itemId: 'form',
                defaults: {
                    padding: '5 25 5 25',
                    allowBlank: false,
                    width: 320

                },
                items: [
                    {
                        name: 'description',
                        text: i18n.getKey('description'),
                        itemId: 'description',
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('description')
                    },
                    Ext.Object.merge(controller.createFieldByAttribute(
                        me.skuAttribute,
                        null,
                        null,
                        'com.qpp.cgp.domain.executecondition.operation.value.FixValue',
                        excludeAttributeValue), {
                        showModifyTag: function (data) {
                            var me = this;
                            var modifyInfo = data?.outputValue;
                            var tipInfoArr = JSBuildModifyTipInfo(modifyInfo);
                            JSFieldContainerAddModifyInfo.apply(me, [modifyInfo, tipInfoArr]);
                        }
                    }),
                    {
                        xtype: 'conditionfieldcontainer',
                        name: 'condition',
                        itemId: 'condition',
                        height: 350,
                        width: 800,
                        allowElse: true,
                        fieldLabel: i18n.getKey('condition'),
                        showModifyTag: function (data) {
                            var me = this;
                            var modifyInfo = data?.condition;
                            var tipInfoArr = JSBuildModifyTipInfo(modifyInfo);
                            JSFieldContainerAddModifyInfo.apply(me, [modifyInfo, tipInfoArr]);
                        }
                    }
                ],
                bbar: [
                    {
                        xtype: 'button',
                        iconCls: 'icon_reset',
                        text: i18n.getKey('reset'),
                        handler: function (btn) {
                            var form = btn.ownerCt.ownerCt;
                            var win = form.ownerCt;
                            win.reset();
                        }
                    },
                    '->',
                    {
                        xtype: 'button',
                        iconCls: 'icon_save',
                        text: i18n.getKey('confirm'),
                        handler: function (btn) {
                            var form = btn.ownerCt.ownerCt;
                            var win = form.ownerCt;
                            var isValid = true;
                            form.items.items.forEach(function (item) {
                                if (item.disabled == false) {
                                    if (item.isValid() == false) {
                                        isValid = false;
                                    }
                                }
                            });
                            if (isValid == true) {
                                var data = {};
                                form.items.items.forEach(function (item) {
                                    if (item.disabled == false) {
                                        if (item.getName() == 'outputValue') {
                                            if (item.xtype == 'attributejsexpressioninputfield') {
                                                data[item.getName()] = item.getValue();
                                            } else {
                                                if (win.skuAttribute.rtAttributeDef.selectType == 'MULTI') {
                                                    var multiValue = item.getValue();
                                                    multiValue = multiValue.map(function (item) {
                                                        return '\'' + item + '\''
                                                    });
                                                    data[item.getName()] = {
                                                        clazz: 'com.qpp.cgp.domain.executecondition.operation.value.FixValue',
                                                        value: '[' + multiValue + ']'
                                                    }
                                                } else {
                                                    data[item.getName()] = {
                                                        clazz: 'com.qpp.cgp.domain.executecondition.operation.value.FixValue',
                                                        value: item.getValue()
                                                    }
                                                }
                                            }
                                        } else {
                                            data[item.getName()] = item.getValue()
                                        }
                                    }
                                });
                                console.log(data);
                                data.clazz = 'com.qpp.cgp.domain.product.config.material.mapping2dto.MappingRule';
                                if (win.createOrEdit == 'create') {
                                    if (data.condition && data.condition.conditionType == 'else') {
                                        if (me.gridSpecialRecord.else) {
                                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('其他条件都不成立时执行的配置已经存在!'));
                                            return;
                                        }
                                    } else if (Ext.isEmpty(data.condition)) {
                                        if (me.gridSpecialRecord.empty) {
                                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('无条件执行的配置已经存在!'));
                                            return;
                                        }
                                    }
                                    win.outGrid.store.proxy.data.push(data);
                                } else {
                                    if (data.condition && data.condition.conditionType == 'else') {
                                        if (me.gridSpecialRecord.else && win.record != me.gridSpecialRecord.else) {
                                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('其他条件都不成立时执行的配置已经存在!'));
                                            return;
                                        }
                                    } else if (Ext.isEmpty(data.condition)) {
                                        if (me.gridSpecialRecord.empty && win.record != me.gridSpecialRecord.empty) {
                                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('无条件执行的配置已经存在!'));
                                            return;
                                        }
                                    }
                                    win.outGrid.store.proxy.data[win.record.index] = data;
                                }
                                //触发修改事件
                                var centerContainer = Ext.getCmp('productMaterialMappingV3_CenterContainer');
                                if (centerContainer) {
                                    centerContainer.fireEvent('dirty');
                                }
                                win.outGrid.store.load();
                                win.close();
                            }
                        }
                    },
                    {
                        xtype: 'button',
                        iconCls: 'icon_cancel',
                        text: i18n.getKey('cancel'),
                        handler: function (btn) {
                            var form = btn.ownerCt.ownerCt;
                            var win = form.ownerCt;
                            win.close();
                        }
                    }
                ]
            }
        ];
        me.callParent();
    },
    listeners: {
        afterrender: function (win) {
            var form = win.getComponent('form');
            if (win.record) {
                win.setValue(win.record.getData());
            }

        }
    }
});
