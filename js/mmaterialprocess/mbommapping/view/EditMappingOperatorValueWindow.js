/**
 * Created by nan on 2019/4/22.
 *
 */
Ext.define('CGP.mmaterialprocess.mbommapping.view.EditMappingOperatorValueWindow', {
    extend: 'Ext.window.Window',
    requires: ['CGP.mmaterialprocess.mbommapping.view.AttributeSelectField', 'CGP.mmaterialprocess.mbommapping.view.MMPredicatesField'],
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
    getValue: function () {
        var me = this;
        var result = {};
        var form = me.items.items[0];
        for (var i = 0; i < form.items.items.length; i++) {
            var item = form.items.items[i];
            if (item.xtype == 'gridcombo' || item.xtype == 'gridfieldwithcrud') {
                result[item.getName()] = item.getSubmitValue();
            } else {
                result[item.getName()] = item.getValue();
            }
        }
        /*
                result.clazz = me.mappingType;
        */
        return result;
    },
    setValue: function (data) {
        var me = this;
        var form = me.items.items[0];
        for (var i = 0; i < form.items.items.length; i++) {
            var item = form.items.items[i];
            if (item.xtype == 'gridcombo' || item.xtype == 'gridfieldwithcrud') {
                item.setSubmitValue(data[item.getName()]);
            } else {
                item.setValue(data[item.getName()]);
            }
        }
        if (data.mbiId && data.mmPredicates) {
            form.getComponent('mmPredicates').mbiId = data.mbiId;
        }
    },
    listeners: {
        'afterrender': function (view) {
            if (view.record) {
                view.setValue(view.record.getData());
            }
        }
    },
    /**
     * 根据类型构建对应的items
     */
    buildFormItems: function (mappingType) {
        var me = this;
        var mmtId = me.mmtId;
        var smtId = me.smtId;
        var mbiId = me.record?.get('mbiId');
        var descriptionStr = me.record?.get('description');
        var items = [];
        var description = {
            xtype: 'textfield',
            name: 'description',
            itemId: 'description',
            value: descriptionStr,
            fieldLabel: i18n.getKey('description'),
            allowBlank: false
        };
        /*  var attrPath = {
              xtype: 'textfield',
              name: 'attrPath',
              itemId: 'attrPath',
              multiselect: false,
              editable: false,
              fieldStyle: 'background-color:silver',
              mmtId: mmtId,
              // disabled: true,
              /!*   valueField: '_id',
                 displayField: 'name',*!/
              readOnly: true,
              fieldLabel: i18n.getKey('attribute') + i18n.getKey('path'),
              allowBlank: false
          };*/
        var attrPath = {
            xtype: 'attributeselectfield',
            name: 'attrPath',
            itemId: 'attrPath',
            multiselect: false,
            mmtId: mmtId,
            editable: false,
            valueField: 'path',
            displayField: 'name',
            fieldLabel: i18n.getKey('attribute') + i18n.getKey('path'),
            allowBlank: false
        };
        var mbiId = {
            xtype: 'textfield',
            name: 'mbiId',
            readOnly: true,
            value: mbiId,
            fieldStyle: 'background-color:silver',
            itemId: 'mbiId',
            fieldLabel: i18n.getKey('生产BOMItem') + i18n.getKey('id')
        };
        var value = {
            xtype: 'valueexfield',
            name: 'value',
            itemId: 'value',
            fieldLabel: i18n.getKey('value'),
            allowBlank: false
        };
        var clonedCount = {
            xtype: 'valueexfield',
            name: 'clonedCount',
            itemId: 'clonedCount',
            fieldLabel: i18n.getKey('clonedCount'),
            commonPartFieldConfig: {
                uxTextareaContextData: true,
                defaultValueConfig: {
                    type: 'Number',
                    clazz: 'com.qpp.cgp.value.ConstantValue',
                    typeSetReadOnly: true
                }
            },
            allowBlank: false
        };
        var qty = {
            xtype: 'valueexfield',
            name: 'qty',

            itemId: 'qty',
            allowBlank: false,
            fieldLabel: i18n.getKey('qty'),
            commonPartFieldConfig: {
                uxTextareaContextData: true,
                defaultValueConfig: {
                    type: 'Number',
                    clazz: 'com.qpp.cgp.value.ConstantValue',
                    typeSetReadOnly: true
                }
            },
        };
        var numerator = {
            xtype: 'valueexfield',
            name: 'numerator',
            itemId: 'numerator',
            fieldLabel: i18n.getKey('numerator'),
            commonPartFieldConfig: {
                uxTextareaContextData: true,
                defaultValueConfig: {
                    type: 'Number',
                    clazz: 'com.qpp.cgp.value.ConstantValue',
                    typeSetReadOnly: true
                }
            },
            allowBlank: false
        };
        var condition = {
            xtype: 'valueexfield',
            name: 'condition',
            allowBlank: true,
            itemId: 'condition',
            fieldLabel: i18n.getKey('condition'),
            commonPartFieldConfig: {
                defaultValueConfig: {
                    type: 'Boolean',
                    typeSetReadOnly: true,
                }
            }
        };
        var denominator = {
            xtype: 'valueexfield',
            name: 'denominator',
            itemId: 'denominator',
            fieldLabel: i18n.getKey('denominator'),
            allowBlank: false,
            commonPartFieldConfig: {
                uxTextareaContextData: true,
                defaultValueConfig: {
                    type: 'Number',
                    clazz: 'com.qpp.cgp.value.ConstantValue',
                    typeSetReadOnly: true
                }
            }
        };
        var mmPredicates = {
            xtype: 'mmpredicatesfield',
            name: 'mmPredicates',
            itemId: 'mmPredicates',
            fieldLabel: i18n.getKey('optionalMaterials') + i18n.getKey('过滤') + i18n.getKey('config'),
            allowBlank: false,
            mmtId: mmtId
        };
        var template = {
            xtype: 'textfield',
            name: 'template',
            allowBlank: false,
            itemId: 'template',
            fieldLabel: i18n.getKey('template')
        };
        var mmuVariables = {
            xtype: 'gridfieldwithcrud',
            name: 'mmuVariables',
            itemId: 'mmuVariables',
            fieldLabel: i18n.getKey('mmuVariables'),
            width: 700,
            height: 200,
            minHeight: 100,
            allowBlank: false,
            gridConfig: {
                renderTo: JSGetUUID(),
                autoScroll: true,
                minHeight: 100,
                maxHeight: 200,
                store: {
                    autoSync: true,
                    fields: [
                        'key',
                        {
                            name: 'value',
                            type: 'object'
                        },
                        {
                            name: 'clazz',
                            type: 'string',
                            value: 'com.qpp.qris.prepss.domain.mapping.KeyValuePair'
                        }],
                    data: []
                },
                columns: [
                    {
                        xtype: 'gridcolumn',
                        dataIndex: 'key',
                        tdCls: 'vertical-middle',
                        width: 250,
                        itemId: 'key',
                        text: i18n.getKey('key'),
                        renderer: function (value, me, record) {
                            return value;
                        }
                    },
                    {
                        xtype: 'valueexcomponentcolumn',
                        dataIndex: 'value',
                        tdCls: 'vertical-middle',
                        itemId: 'value',
                        flex: 1,
                        nullCanEdit: false,//在渲染时，如果valueEx值为null,是否返回null，还是一个编辑的按钮
                        canChangeValue: false,//是否可以通过编辑改变record的值
                        text: i18n.getKey('value')
                    }
                ]
            },
            formItems: [
                {
                    name: 'key',
                    itemId: 'key',
                    xtype: 'textfield',
                    labelWidth: 50,
                    fieldLabel: i18n.getKey('key'),
                    allowBlank: false
                },
                {
                    name: 'value',
                    itemId: 'value',
                    labelWidth: 50,
                    xtype: 'valueexfield',
                    fieldLabel: i18n.getKey('value'),
                    allowBlank: false
                }
            ]
        };
        switch (mappingType) {
            case  'com.qpp.qris.eds.domain.mapping.AttrMappingOperator': {
                items = ([attrPath, description, value]);
                break;

            }
            case  'com.qpp.qris.eds.domain.mapping.MBICloneMappingOperator': {
                items = ([mbiId, description, clonedCount]);
                break;
            }
            case 'com.qpp.qris.eds.domain.mapping.ScopeMappingOperator': {
                items = ([mbiId, description, mmPredicates]);
                break;
            }
            case  'com.qpp.qris.eds.domain.mapping.LiteralQtyDescMappingOperator': {
                items = ([mbiId, description, condition, qty]);
                break;
            }
            case 'com.qpp.qris.eds.domain.mapping.RatioQtyDescMappingOperator': {
                items = ([mbiId, description, condition, numerator, denominator]);
                break;
            }
            case 'com.qpp.qris.eds.domain.mapping.DescriptionMappingOperator': {
                items = ([description, template, mmuVariables]);
                break;
            }
        }
        return items;
    },
    initComponent: function () {
        var me = this;
        var mmtId = null;
        var smtId = null;
        var controller = me.controller = Ext.create('CGP.mmaterialprocess.mbommapping.controller.Controller');
        var baseForm = me.grid.ownerCt.getComponent('baseInfoForm');
        var materialName = baseForm.getComponent('mmtId').selectedRecords[0].get('name');
        me.mmtId = mmtId = baseForm.getComponent('mmtId').selectedRecords[0].getId();
        me.smtId = smtId = baseForm.getComponent('smtId').selectedRecords[0].getId();
        controller.getAttributeValueOperatorContext(mmtId, smtId);
        controller.getBomItemOperatorContext(mmtId, smtId);
        me.createOrEdit = me.lastStepWin ? 'create' : 'edit';//有上一步的窗口，即为新建
        me.title = i18n.getKey(me.createOrEdit) + i18n.getKey('mapping');
        var nodeType = {
            'com.qpp.qris.eds.domain.material.MMType': 'MaterialType',
            'com.qpp.qris.eds.domain.material.MMU': 'MaterialSpu',
            'com.qpp.qris.eds.domain.bomitem.UnassignedMBomItem': 'bomItem',//待定
            'com.qpp.qris.eds.domain.bomitem.OptionalMBomItem': 'bomItem',//可选
            'com.qpp.qris.eds.domain.bomitem.MultiBOMItem': 'bomItem',//多个
            'com.qpp.qris.eds.domain.bomitem.SingleBOMItem': 'bomItem',//单个
            'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem': 'bomItem',//完备
            'com.qpp.qris.eds.domain.decisionNode.MBICondition': 'mbiCondition',
            'com.qpp.qris.eds.domain.decisionNode.MBINode': 'mbiNode',
            'com.qpp.qris.eds.domain.decisionNode.MMNode': 'mmNode',
            'com.qpp.qris.eds.domain.decisionNode.MMCondition': 'mmCondition'
        };
        var icon = {
            bomItem: '../mbom/icon/B.png',
            MaterialType: '../mbom/icon/M1.png',
            MaterialSpu: '../mbom/icon/M1.png',
            mbiCondition: '../mbom/icon/D.png',
            mbiNode: '../mbom/icon/D.png',
            mmCondition: '../mbom/icon/D.png',
            mmNode: '../mbom/icon/D.png'
        };
        var completeTreeStore = Ext.create('CGP.mmaterialprocess.mbommapping.store.CompleteBom', {//通过Id路径进行查询
            proxy: {
                type: 'treerest',
                url: mBomApiPath + 'api/eds/materials/' + mmtId + '/competedTree/children',
                headers: {
                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                },
                reader: {
                    type: 'json',
                    root: 'data'
                }
            },
            root: {
                _id: mmtId,
                name: materialName
            }
        });
        completeTreeStore.on('load', function (store, node, records) {
            Ext.Array.each(records, function (item) {
                var type = item.get('type');
                item.set('icon', icon[nodeType[item.get('clazz')]]);
            });
            Ext.each(records, function (item) {
                if ('root' != item.data._id) {
                    item.setId(item.data.parentId + '-' + item.data._id);
                    item.set('id', item.data._id);
                    item.commit();
                }
            });
        });
        var form = Ext.create('Ext.ux.form.ErrorStrickForm', {
            border: false,
            margin: '2 25 5 25',
            defaults: {
                width: 350,
            },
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
                type: 'vbox'
            },
            items: [
                {
                    xtype: 'combo',
                    name: 'clazz',
                    itemId: 'clazz',
                    value: me.mappingType,
                    valueField: 'value',
                    displayField: 'display',
                    fieldLabel: i18n.getKey('type'),
                    editable: false,
                    hidden: !(me.mappingType == 'com.qpp.qris.eds.domain.mapping.LiteralQtyDescMappingOperator' ||
                        me.mappingType == 'com.qpp.qris.eds.domain.mapping.RatioQtyDescMappingOperator'),
                    allowBlank: false,
                    store: {
                        xtype: 'store',
                        fields: ['value', 'display'],
                        data: [
                            /*  {
                                  display: '属性映射',
                                  value: 'com.qpp.qris.eds.domain.mapping.AttrMappingOperator'
                              },
                              {
                                  display: 'BOMItem可选物料过滤映射',
                                  value: 'com.qpp.qris.eds.domain.mapping.ScopeMappingOperator'
                              },
                              {
                                  display: 'BOMItem克隆数量映射',
                                  value: 'com.qpp.qris.eds.domain.mapping.MBICloneMappingOperator'
                              },
                              {
                                  display: '物料描述模板映射',
                                  value: 'com.qpp.qris.eds.domain.mapping.DescriptionMappingOperator'
                              },*/
                            {
                                display: 'BOMItem数量映射',
                                value: 'com.qpp.qris.eds.domain.mapping.LiteralQtyDescMappingOperator'
                            },
                            {
                                display: 'BOMItem数量映射(比例)',
                                value: 'com.qpp.qris.eds.domain.mapping.RatioQtyDescMappingOperator'
                            }
                        ]
                    },
                    listeners: {
                        change: function (com, newValue, oldValue) {
                            var me = this;
                            var form = me.ownerCt;
                            var win = form.ownerCt;
                            form.suspendLayouts();
                            for (var i = 0; i < form.items.items.length; i++) {
                                var item = form.items.items[i];
                                if (item.itemId != 'clazz') {
                                    form.remove(item);
                                    i--;
                                }
                            }
                            var item = win.buildFormItems(newValue);
                            form.add(item);
                            form.resumeLayouts();
                            form.doLayout();
                        }
                    }
                }
            ]
        });
        var items = me.buildFormItems(me.mappingType);
        me.form = form;
        form.add(items);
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
                            win.lastStepWin.close();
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
                    win.close();
                }
            }
        ];
        //各个类型的mapping中的字段不相同
        me.items = [form];
        me.callParent();
    }
})
