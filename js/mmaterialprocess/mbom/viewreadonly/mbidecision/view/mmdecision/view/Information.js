/**
 * Created by nan on 2019/3/21.
 */
Ext.syncRequire(['CGP.mmaterialprocess.mbom.model.Material']);
Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.view.mmdecision.view.Information', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.mbinodeform',
    title: i18n.getKey('info'),
    defaults: {
        padding: '10 10 7 10',
        width: 600
    },
    border: false,
    clazz: null,
    setValue: function (data) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.xtype == 'uxfieldcontainer') {
                if (data && data['condition']) {
                    item.setValue(data['condition']);
                } else {
                    item.setValue(null)
                }
            } else if (item.getName() == 'clazz') {
                if (data && data[item.getName()]) {
                    item.setValue(data[item.getName()]);
                    item.setReadOnly(true);
                } else {
                    item.reset();
                }
            } else if (item.name == 'displayMaterial') {
                item.setInitialValue(data['scope'].mm.idReference);
            } else {
                if (data && data[item.getName()]) {
                    item.setValue(data[item.getName()]);
                } else {
                    item.reset();
                }
            }
        }
    },
    isValid: function () {
        this.msgPanel.hide();
        errors = {};
        var isValid = true;
        this.items.items.forEach(function (f) {
            if (f.xtype == 'uxfieldcontainer') {
                if (!f.isValid()) {
                    isValid = false;
                    errors[f.getFieldLabel()] = '不允许为空';
                }
            } else {
                if (!f.isValid()) {
                    isValid = false;
                    errors[f.getFieldLabel()] = f.getErrors();
                }
            }

        });
        isValid ? null : this.showErrors(errors);
        return isValid;
    },
    getValues: function () {
        var me = this;
        if (me.isValid()) {
            var result = {};
            for (var i = 0; i < me.items.items.length; i++) {
                var item = me.items.items[i];
                if (item.name == 'displayMaterial') {
                    result['scope'] = {
                        clazz: me.materialScopeType,
                        mm: {
                            clazz: item.getValue().clazz,
                            idReference: item.getValue()._id
                        }
                    };
                    //result[item.getName()]= item.getRawValue()[0];
                } else {
                    if (!Ext.isEmpty(item.name)) {
                        result[item.name] = item.getValue();
                    }
                }
            }
            return result;
        }

    },
    initComponent: function () {
        var me = this;
        var operatorStore = Ext.create('CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.store.OperatorStore');
        /*var localStore = Ext.create('Ext.data.TreeStore', {
            autoLoad: true,
            rootVisible: false,
            fields: [
                'text', 'value'
            ],
            proxy: {
                type: 'memory'
            },
            root: {
                expanded: true,
                children: (CGP.mmaterialprocess.mbom.viewreadonly.mbidecision.config.Config.data).children
            }
        });*/
        var store1 = Ext.create('CGP.mmaterialprocess.mbom.store.Material');

        me.items = [
            {
                xtype: 'combo',
                fieldLabel: i18n.getKey('type'),
                name: 'clazz',
                allowBlank: false,
                itemId: 'clazz',
                value: me.clazz,
                readOnly: me.clazz,
                editable: false,
                displayField: 'display',
                valueField: 'value',
                store: Ext.create('Ext.data.Store', {
                    fields: ['display', 'value'],
                    data: [
                        {
                            display: 'MMNode',
                            value: 'com.qpp.qris.eds.domain.decisionNode.MMNode'
                        },
                        {
                            display: 'MMCondition',
                            value: 'com.qpp.qris.eds.domain.decisionNode.MMCondition'
                        }
                    ]
                })
            },
            {
                xtype: 'textfield',
                fieldLabel: i18n.getKey('description'),
                allowBlank: false,
                name: 'description',
                itemId: 'description'
            },
            {
                xtype: 'combo',
                fieldLabel: i18n.getKey('reason'),
                allowBlank: false,
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        {
                            name: 'name'
                        },
                        {
                            name: 'value'
                        }
                    ],
                    data: [
                        {
                            name: 'USER',
                            value: 'USER'
                        },
                        {
                            name: 'MANUFACTURE',
                            value: 'MANUFACTURE'
                        }
                    ]
                }),
                editable: false,
                displayField: 'name',
                valueField: 'value',
                name: 'reason',
                itemId: 'reason'
            },
            {
                xtype: 'uxfieldcontainer',
                layout: 'hbox',
                labelAlign: 'left',
                defaults: {},
                allowBlank: false,
                name: 'condition',
                itemId: 'condition',
                fieldLabel: i18n.getKey('condition'),
                isValid: function () {
                    var me = this;
                    if (me.allowBlank) {
                        return true
                    } else {
                        if (Ext.isEmpty(me.getValue())) {
                            return false;
                        } else {
                            return true;
                        }
                    }
                },
                getValue: function () {
                    var me = this;
                    return me.getComponent('diyConditionExpression').getValue();
                },
                setValue: function (value) {
                    var me = this;
                    me.getComponent('diyConditionExpression').setValue(value);
                },
                items: [
                    {
                        xtype: 'button',
                        value: null,
                        getValue: function () {
                            var me = this;
                            return me.value;
                        },
                        setValue: function (value) {
                            var me = this;
                            me.value = value;
                        },
                        itemId: 'diyConditionExpression',
                        text: i18n.getKey('compile'),
                        flex: 4,
                        handler: function (button) {
                            var valueEx = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.valueExV3.GroupGridTab', {
                                itemId: 'diyConditionExpressionWindow',
                                commonPartFieldConfig: {
                                    isCanUseTemplate: true,
                                    defaultValueConfig: {
                                        clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                                        type: 'Boolean'
                                    }
                                },
                                listeners: {
                                    'afterrender': function (view) {
                                        /*view.getFormPanel().form.getFields().items[0].setValue('com.qpp.cgp.value.ExpressionValueEx');//设置初始的type
                                        view.getFormPanel().form.getFields().items[1].setValue('Array');//设置初始的数据类型*/
                                        if (button.value) {
                                            view.getGridPanel().setValue(button.value.constraints);
                                            view.getFormPanel().setValue(button.value);
                                        } else {
                                            view.getGridPanel().setValue({});
                                        }
                                    }
                                }
                            });
                            var win = Ext.create('Ext.window.Window', {
                                modal: true,
                                constrain: true,
                                maximizable: true,
                                layout: 'fit',
                                width: '60%',
                                height: '70%',
                                title: i18n.getKey('compile'),
                                items: [valueEx],
                                bbar: [
                                    '->',
                                    {
                                        xtype: 'button',
                                        text: i18n.getKey('confirm'),
                                        iconCls: 'icon_agree',
                                        handler: function (btn) {
                                            var formPanel = btn.ownerCt.ownerCt.getComponent('diyConditionExpressionWindow').getFormPanel();
                                            var gridPanelValue = btn.ownerCt.ownerCt.getComponent('diyConditionExpressionWindow').getGridPanelValue();
                                            var formPanelValue = btn.ownerCt.ownerCt.getComponent('diyConditionExpressionWindow').getFormPanelValue();
                                            formPanelValue.constraints = gridPanelValue;
                                            if (!formPanel.isValid()) {
                                                return
                                            } else {
                                                if (formPanelValue.clazz == 'com.qpp.cgp.value.ExpressionValueEx' && Ext.isEmpty(formPanelValue.expression)) {
                                                    Ext.Msg.alert(i18n.getKey('prompt'), '基本信息中的表达式不能为空！')
                                                } else {
                                                    button.value = formPanelValue;
                                                    win.close();
                                                }
                                            }
                                        }
                                    },
                                    {
                                        xtype: 'button',
                                        text: i18n.getKey('cancel'),
                                        iconCls: 'icon_cancel',
                                        handler: function (btn) {
                                            win.close();
                                        }
                                    }
                                ]
                            });
                            win.show();
                        }
                    }
                ]
            }
        ];
        var materialCombo = {
            allowBlank: false,
            name: 'displayMaterial',
            xtype: 'uxtreecombohaspaging',
            haveReset: true,
            ishiddenCheckSelected: true,
            infoUrl: mBomApiPath + 'api/eds/materials/{recordId}',
            pathUrl: mBomApiPath + 'api/eds/materials/{recordId}/hierarchyPath',
            fieldLabel: i18n.getKey('itemMaterial'),
            itemId: 'displayMaterial',
            store: store1,
            displayField: 'name',
            valueField: '_id',
            treeWidth: 450,
            rootVisible: me.rootVisible,
            multiselect: false,
            useRawValue: true,
            selType: 'rowmodel',
            defaultColumnConfig: {
                renderer: function (value, metaData, record) {
                    if (record.getId()) {
                        return value + '(' + record.getId() + ')'
                    }
                }
            },
            editable: false,
            extraColumn: [
                {
                    text: i18n.getKey('type'),
                    flex: 1,
                    dataIndex: 'type',
                    renderer: function (value) {
                        var type;
                        if (value == 'MaterialSpu') {
                            type = '<div style="color: green">' + i18n.getKey('MMU') + '</div>'
                        } else if (value == 'MaterialType') {
                            type = '<div style="color: blue">' + i18n.getKey('MMT') + '</div>'
                        }
                        return type;
                    }

                }
            ]
        };
        me.listeners = {
            beforerender: function (comp) {
                if (!Ext.isEmpty(me.record)) {
                    var type = me.record.get('type');
                    var mmDecisionType = me.record.get('clazz');
                    if (mmDecisionType == 'com.qpp.qris.eds.domain.decisionNode.MMNode' && me.materialScopeType == 'com.qpp.qris.eds.domain.materialScope.SingleMaterialScope') {
                        comp.add(materialCombo);
                    } else {
                        comp.add();
                    }

                } else {

                    if (me.mmDecisionType == 'com.qpp.qris.eds.domain.decisionNode.MMNode' && me.materialScopeType == 'com.qpp.qris.eds.domain.materialScope.SingleMaterialScope') {
                        comp.insert(materialCombo);
                    }
                }
            },
            afterrender: function () {
                /*//抽出需要使用到uxtreecomhaspaging的组件字段
                if (!Ext.isEmpty(me.record)) {
                    var itemMaterialValue = me.record.data.material;
                    me.form.loadRecord(me.record);
                    var materialLoss = me.getComponent('materialLoss');
                    if (itemMaterialValue) {

                    }
                    materialLoss.setValue(me.record.get('materialLoss'));
                }*/
            }
        };
        me.callParent();
    },
    refreshData: function (data) {
        var me = this;
        me.setValue(data);
    }
});
