/**
 * Created by nan on 2019/4/22.
 * 根据MBI选择了不同的id，可以选择的MBIOperationType随着改变
 * 只能选择BOMItem,BOMtiem节点不需要再展开
 */
Ext.define('CGP.mmaterialprocess.mbommapping.view.CreateMappingOperatorValueWindow', {
    extend: 'Ext.window.Window',
    requires: [
        'CGP.mmaterialprocess.mbommapping.view.AttributeSelectField',
        'CGP.mmaterialprocess.mbommapping.view.MMPredicatesField'
    ],
    modal: true,
    constrain: true,
    layout: 'fit',
    mappingType: null,
    lastStepWin: null,//上一步的窗口
    createOrEdit: null,
    record: null,
    grid: null,
    mmtId: null,
    smtId: null,
    mbiId: null,
    mbiPath: null,
    mbiClazz: null,
    mbiScopeTypeArray: null,
    getValue: function () {
        var me = this;
        var result = {};
        var form = me.items.items[0];
        for (var i = 0; i < form.items.items.length; i++) {
            var item = form.items.items[i];
            result[item.getName()] = item.getValue();
        }
        if (me.mappingType == 'MBIMappingOperator') {//如果类型是MBI节点选择类型
            result.clazz = result.MBIMappingOperatorType;
            result.mbiId = me.mbiId;
        } else {
            result.clazz = me.mappingType;
        }
        return result;
    },
    setValue: function (data) {
        var me = this;
        var form = me.items.items[0];
        for (var i = 0; i < form.items.items.length; i++) {
            var item = form.items.items[i];
            item.setValue(data[item.getName()]);
        }
    },
    listeners: {
        'afterrender': function (view) {
            if (view.record) {
                view.setValue(view.record.getData());
            }
        }
    },
    initComponent: function () {
        var me = this;
        me.createOrEdit = me.lastStepWin ? 'create' : 'edit';//有上一步的窗口，即为新建
        me.controller = controller = Ext.create('CGP.mmaterialprocess.mbommapping.controller.Controller');
        me.title = i18n.getKey(me.createOrEdit) + i18n.getKey('mapping');
        var mmtId = null;
        var smtId = null;
        var baseForm = me.grid.ownerCt.getComponent('baseInfoForm');
        me.mmtId = mmtId = baseForm.getComponent('mmtId').selectedRecords[0].getId();
        var materialName = baseForm.getComponent('mmtId').selectedRecords[0].get('name');
        me.mmtId = mmtId = baseForm.getComponent('mmtId').selectedRecords[0].getId();
        me.smtId = smtId = baseForm.getComponent('smtId').selectedRecords[0].getId();
        controller.getAttributeValueOperatorContext(mmtId, smtId);
        controller.getBomItemOperatorContext(mmtId, smtId);
        var selectMBIMappingTypeCombo = Ext.widget('combo', {
            displayField: 'display',
            valueField: 'value',
            itemId: 'MBIMappingOperatorType',
            name: 'MBIMappingOperatorType',
            width: 300,
            disabled: true,
            hidden: true,
            allowBlank: false,
            editable: false,
            fieldLabel: i18n.getKey('BOMItem映射类型'),
            store: Ext.create('Ext.data.Store', {
                fields: [
                    'display', 'value'
                ],
                proxy: {
                    type: 'memory'
                },
                data: []
            }),
            listeners: {
                change: function (view, newValue, oldValue) {
                    var form = view.ownerCt;
                    for (var i = 0; i < form.items.items.length; i++) {
                        var item = form.items.items[i];
                        if (item.itemId == 'MBIMappingOperatorType' || item.itemId == 'mbiId' || item.itemId == 'description') {
                            //这三项为共有的
                        } else {
                            item.setDisabled(true);
                            item.hide();
                        }
                    }
                    switch (newValue) {
                        case 'com.qpp.qris.eds.domain.mapping.MBICloneMappingOperator': {
                            clonedCount.setDisabled(false);
                            clonedCount.show();
                            break;
                        }
                        case 'com.qpp.qris.eds.domain.mapping.ScopeMappingOperator': {
                            var win = form.ownerCt;
                            mmPredicates.setDisabled(false);
                            mmPredicates.show();
                            var mmtId = win.mmtId;
                            var mbiPath = win.mbiPath
                            mbiPath = mbiPath.replace(mmtId, '');
                            mbiPath = mbiPath.replace(/-/g, '/');
                            var rawMMPredicatesData = controller.buildMMPredicatesData(mmtId, mbiPath);
                            mmPredicates.setValue(rawMMPredicatesData);
                            mmPredicates.mbiPath = mbiPath;
                            mmPredicates.mmtId = mmtId;
                            break;
                        }
                        case  'com.qpp.qris.eds.domain.mapping.LiteralQtyDescMappingOperator': {
                            qty.setDisabled(false);
                            qty.show();
                            condition.show();
                            condition.setDisabled(false);
                            break;
                        }
                        case 'com.qpp.qris.eds.domain.mapping.RatioQtyDescMappingOperator': {
                            numerator.setDisabled(false);
                            numerator.show();
                            denominator.setDisabled(false);
                            denominator.show();
                            condition.show();
                            condition.setDisabled(false);
                            break;
                        }
                    }
                }

            }
        });

        var attrPath = Ext.widget('attributeselectfield', {
            name: 'attrPath',
            itemId: 'attrPath',
            width: 300,
            multiselect: false,
            disabled: true,
            mmtId: mmtId,
            editable: false,
            valueField: 'path',
            displayField: 'name',
            hidden: true,
            fieldLabel: i18n.getKey('attribute') + i18n.getKey('path'),
            allowBlank: false
        });
        var description = Ext.widget('textfield', {
            name: 'description',
            itemId: 'description',
            width: 300,
            disabled: true,
            hidden: true,
            fieldLabel: i18n.getKey('description'),
            allowBlank: false
        });
        var value = Ext.widget('valueexfield', {
            name: 'value',
            itemId: 'value',
            width: 300,
            disabled: true,
            hidden: true,
            fieldLabel: i18n.getKey('value'),
            allowBlank: false
        });
        var clonedCount = Ext.widget('valueexfield', {
            name: 'clonedCount',
            itemId: 'clonedCount',
            width: 300,
            disabled: true,
            hidden: true,
            commonPartFieldConfig: {
                uxTextareaContextData: true,
                defaultValueConfig: {
                    type: 'Number',
                    clazz: 'com.qpp.cgp.value.ConstantValue',
                    typeSetReadOnly: true
                }
            },
            fieldLabel: i18n.getKey('clonedCount'),
            allowBlank: false
        });
        var qty = Ext.widget('valueexfield', {
            name: 'qty',
            width: 300,
            disabled: true,
            hidden: true,
            itemId: 'qty',
            commonPartFieldConfig: {
                uxTextareaContextData: true,
                defaultValueConfig: {
                    type: 'Number',
                    clazz: 'com.qpp.cgp.value.ConstantValue',
                    typeSetReadOnly: true
                }
            },
            fieldLabel: i18n.getKey('qty'),
            allowBlank: false
        });
        var numerator = Ext.widget('valueexfield', {
            name: 'numerator',
            itemId: 'numerator',
            width: 300,
            disabled: true,
            commonPartFieldConfig: {
                uxTextareaContextData: true,
                defaultValueConfig: {
                    type: 'Number',
                    clazz: 'com.qpp.cgp.value.ConstantValue',
                    typeSetReadOnly: true
                }
            },
            hidden: true,
            fieldLabel: i18n.getKey('numerator'),
            allowBlank: false
        });
        var denominator = Ext.widget('valueexfield', {
            name: 'denominator',
            width: 300,
            disabled: true,
            hidden: true,
            itemId: 'denominator',
            fieldLabel: i18n.getKey('denominator'),
            allowBlank: false
        });
        var mmPredicates = Ext.widget('mmpredicatesfield', {
            name: 'mmPredicates',
            width: 300,
            disabled: true,
            hidden: true,
            itemId: 'mmPredicates',
            fieldLabel: i18n.getKey('可选物料过滤配置'),
            allowBlank: false
        });
        var condition = Ext.widget('valueexfield', {
            name: 'condition',
            width: 300,
            disabled: true,
            hidden: true,
            itemId: 'condition',
            fieldLabel: i18n.getKey('condition'),
            allowBlank: true,
        });
        var form = Ext.create('Ext.ux.form.ErrorStrickForm', {
            border: false,
            width: 400,
            minHeight: 100,
            isValid: function () {
                this.msgPanel.hide();
                var errors = {};
                var isValid = true;
                this.items.items.forEach(function (f) {
                    if (!f.isValid()) {
                        isValid = false;
                        if (Ext.isObject(f.getErrors())) {
                            Ext.Object.merge(errors, f.getErrors());
                        } else {
                            errors[f.getFieldLabel()] = f.getErrors();
                        }
                    }
                });
                isValid ? null : this.showErrors(errors);
                return isValid;
            },
            layout: {
                type: 'vbox',
                align: 'center',
                pack: 'center'
            },
            defaults: {
                disabled: true,
                hidden: true,
            },
            items: [/*MBIId, */selectMBIMappingTypeCombo, attrPath, description, value, clonedCount, condition, qty, numerator, denominator, mmPredicates]
        });
        me.form = form;
        me.bbar = [
            {
                xtype: 'button',
                text: i18n.getKey('lastStep'),
                iconCls: 'icon_previous_step',
                hidden: Ext.isEmpty(me.lastStepWin),
                handler: function () {
                    me.destroy()
                }
            },
            '->',
            {
                text: i18n.getKey('confirm'),
                iconCls: 'icon_agree',
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    var form = win.items.items[0];
                    if (form.isValid()) {
                        var result = win.getValue();
                        if (win.record) {
                            for (var i in result) {
                                win.record.set(i, result[i]);
                            }

                        } else {
                            var record = new me.grid.store.model(result);
                            me.grid.store.add(record);
                        }
                        if (win.lastStepWin) {
                            win.lastStepWin.forEach(function (item) {
                                item.close();
                            })
                        }
                        win.close();
                    }
                }
            },
            {
                text: i18n.getKey('cancel'),
                iconCls: 'icon_cancel',
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    if (win.lastStepWin) {
                        win.lastStepWin.forEach(function (item) {
                            item.close();
                        })
                    }
                    win.close();
                }
            }
        ];
//各个类型的mapping中的字段不相同
        switch (me.mappingType) {
            case  'com.qpp.qris.eds.domain.mapping.AttrMappingOperator': {
                description.show();
                attrPath.show();
                value.show();
                description.setDisabled(false);
                attrPath.setDisabled(false);
                value.setDisabled(false);
                break;

            }
            case  'MBIMappingOperator': {
                /*    MBIId.show();
                    MBIId.setDisabled(false);*/
                //根据选择的MBI节点不同，可以选择的selectMBIMappingType类型不同,
                // ScopeMappingOperator类型的仅在MultiBOMItem类型中才可以选择,
                // 一个BOMItem有且仅有一个该类型的配置
                //通过接口指定该BOMItem中可选物料的层级
                //MBICloneMappingOperator该类型仅
                var data = [
                    {
                        display: 'BOMItem数量映射',
                        value: 'com.qpp.qris.eds.domain.mapping.LiteralQtyDescMappingOperator'
                    }, {
                        display: 'BOMItem数量映射(比例)',
                        value: 'com.qpp.qris.eds.domain.mapping.RatioQtyDescMappingOperator'
                    }];
                var path = me.mbiPath;
                if (me.mbiClazz == 'com.qpp.qris.eds.domain.bomitem.SingleBOMItem') {//单
                    // 有决策树的
                    if (Ext.Array.contains(me.mbiScopeTypeArray, 'com.qpp.qris.eds.domain.bomitem.DecisionMaterialScope') || Ext.Array.contains(me.mbiScopeTypeArray, 'com.qpp.qris.eds.domain.materialScope.MultipleMaterialScope')) {
                        //如果是bomitem决策树，则查看该决策树中有多少需要决策的物料，如果没有，则不需决策
                        var rawMMPredicatesData = controller.buildMMPredicatesData(mmtId, path);
                        if (rawMMPredicatesData.length > 0) {
                            data.push({
                                display: '可选物料过滤映射',
                                value: 'com.qpp.qris.eds.domain.mapping.ScopeMappingOperator'
                            });
                        }
                    }
                }
                if (me.mbiClazz == 'com.qpp.qris.eds.domain.bomitem.MultiBOMItem') {//多
                    //MBICloneMappingOperator
                    data.push({
                        display: 'BMOMItem克隆数量映射',
                        value: 'com.qpp.qris.eds.domain.mapping.MBICloneMappingOperator'
                    });
                    if (Ext.Array.contains(me.mbiScopeTypeArray, 'com.qpp.qris.eds.domain.bomitem.DecisionMaterialScope') || Ext.Array.contains(me.mbiScopeTypeArray, 'com.qpp.qris.eds.domain.materialScope.MultipleMaterialScope')) {
                        //如果是bomitem决策树，则查看该决策树中有多少需要决策的物料，如果没有，则不需决策
                        var rawMMPredicatesData = controller.buildMMPredicatesData(mmtId, path);
                        if (rawMMPredicatesData.length > 0) {
                            data.push({
                                display: '可选物料过滤映射',
                                value: 'com.qpp.qris.eds.domain.mapping.ScopeMappingOperator'
                            });
                        }
                    }
                }
                selectMBIMappingTypeCombo.store.proxy.data = data;
                selectMBIMappingTypeCombo.show();
                selectMBIMappingTypeCombo.setDisabled(false);
                description.show();
                description.setDisabled(false);
                break;
            }
        }
        me.items = [form];
        me.callParent();
    }
})
