/**
 *详细页
 **/
Ext.syncRequire(['CGP.mmaterialprocess.mbom.model.Material']);
Ext.define('CGP.mmaterialprocess.mbom.view.mbidecision.view.newbomitem.BomItemBaseInfo', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    defaults: {
        width: 450,
        labelAlign: 'left',
        labelWidth: 85,
        padding: '10 10 5 10'
    },
    itemId: 'bomItemBaseInfo',
    isValid: function () {
        var me = this;
        me.msgPanel.hide();
        var errors = {};
        var isValid = true;
        me.items.items.forEach(function (f) {
            if (f.xtype == 'uxfieldcontainer') {
                if (!f.isValid()) {
                    errors[f.getFieldLabel()] = '数量不能为空';
                    isValid = false;
                }
            } else {
                if (!f.isValid()) {
                    errors[f.getFieldLabel()] = f.getErrors();
                    isValid = false;
                }
            }
        });
        if (isValid == false) {
            this.showErrors(errors);
        }
        return isValid;
    },
    initComponent: function () {
        var me = this;
        me.quantityType = 'QuantityDesc';//现在已经只有该类型，取消了Fix
        /*        if (me.editOrNew == 'add') {
                    me.quantityType = 'Fix';
                } else {
                    if (Ext.isEmpty(me.record.get('qty')) || me.record.get('qty') == 0) {
                        me.quantityType = 'QuantityDesc'
                    } else {
                        me.quantityType = 'Fix'
                    }
                }*/
        me.quantityDesc = me.record == null ? null : me.record.get('quantityDesc');
        var controller = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.controller.Controller');
        var store1 = Ext.create('CGP.mmaterialprocess.mbom.store.Material', {
            root: me.rootNode
        });
        var quantity = {
            xtype: 'uxfieldcontainer',
            fieldLabel: i18n.getKey('quantity') + '(QuantityDesc)',
            itemId: 'quantityDesc',
            name: 'quantityDesc',
            allowBlank: true,
            defaults: {
                labelWidth: 80,
                width: '100%',
                allowBlank: true,
                hideTrigger: true,
                disabled: true,
                hidden: true
            },
            items: [
                {
                    xtype: 'combo',
                    editable: false,
                    width: '100%',
                    margin: '35 0 5 0',
                    disabled: false,
                    hidden: false,
                    name: 'clazz',
                    hideTrigger: false,
                    itemId: 'clazz',
                    fieldLabel: i18n.getKey('type'),
                    store: Ext.create('Ext.data.Store', {
                        fields: ['name', 'value'],
                        data: [
                            {
                                name: 'FillQuantityDesc',
                                value: 'com.qpp.qris.eds.domain.quantity.FillQuantityDesc'
                            },
                            {
                                name: 'LiteralQuantityDesc',
                                value: 'com.qpp.qris.eds.domain.quantity.LiteralQuantityDesc'
                            },
                            {
                                name: 'RatioQuantityDesc',
                                value: 'com.qpp.qris.eds.domain.quantity.RatioQuantityDesc'
                            }, {
                                name: 'NeglectedQuantityDesc',
                                value: 'com.qpp.qris.eds.domain.quantity.NeglectedQuantityDesc'
                            }
                        ]
                    }),
                    displayField: 'name',
                    valueField: 'value',
                    queryMode: 'local',
                    listeners: {
                        change: function (field, newValue, oldValue) {
                            var container = field.ownerCt;
                            var numerator = container.getComponent('numerator');
                            var denominator = container.getComponent('denominator');
                            var quantity = container.getComponent('quantity');
                            if (newValue == 'com.qpp.qris.eds.domain.quantity.RatioQuantityDesc') {
                                numerator.show();
                                numerator.setDisabled(false);
                                denominator.show();
                                denominator.setDisabled(false);
                                quantity.setDisabled(true);
                                quantity.hide();
                            } else if (newValue == 'com.qpp.qris.eds.domain.quantity.LiteralQuantityDesc') {
                                numerator.hide();
                                numerator.setDisabled(true);
                                denominator.hide();
                                denominator.setDisabled(true);
                                quantity.setDisabled(false);
                                quantity.show();
                            } else {
                                numerator.hide();
                                numerator.setDisabled(true);
                                denominator.hide();
                                denominator.setDisabled(true);
                                quantity.setDisabled(true);
                                quantity.hide();
                            }
                        }
                    }
                },
                {
                    xtype: 'numberfield',
                    itemId: 'numerator',
                    name: 'numerator',
                    fieldLabel: i18n.getKey('numerator')
                },
                {
                    xtype: 'numberfield',
                    itemId: 'denominator',
                    name: 'denominator',
                    fieldLabel: i18n.getKey('denominator')
                },
                {
                    xtype: 'numberfield',
                    itemId: 'quantity',
                    name: 'quantity',
                    fieldLabel: i18n.getKey('quantity') + i18n.getKey('value')
                }
            ]
        };
        var roundPointTypesStore = Ext.create('CGP.mmaterialprocess.roundingpointtype.store.RoundingPointTypeStore');
        var roundPointTypes = {
            name: 'roundPointTypes',
            xtype: 'gridcombo',
            itemId: 'roundPointTypes',
            fieldLabel: i18n.getKey('roundingPointType'),
            multiSelect: true,
            displayField: 'name',
            valueField: '_id',
            //labelAlign: 'right',
            store: roundPointTypesStore,
            queryMode: 'remote',
            editable: false,
            matchFieldWidth: false,
            pickerAlign: 'bl',
            gridCfg: {
                store: roundPointTypesStore,
                height: 300,
                width: 550,
                viewConfig: {
                    enableTextSelection: true
                },
                selType: 'checkboxmodel',
                columns: [
                    {
                        text: i18n.getKey('id'),
                        width: 80,
                        dataIndex: '_id'
                    },
                    {
                        text: i18n.getKey('name'),
                        width: 200,
                        dataIndex: 'name'
                    }, {
                        text: i18n.getKey('type'),
                        dataIndex: 'clazz',
                        itemId: 'clazz',
                        flex: 1,
                        sortable: true,
                        renderer: function (value, mateData, record) {
                            return value.split('.').pop();
                        }
                    }
                ],
                tbar: {
                    layout: {
                        type: 'column'
                    },
                    defaults: {
                        width: 170,
                        isLike: false,
                        padding: 2
                    },
                    items: [
                        {
                            xtype: 'textfield',
                            fieldLabel: i18n.getKey('id'),
                            name: '_id',
                            labelWidth: 40
                        },
                        {
                            xtype: 'textfield',
                            fieldLabel: i18n.getKey('name'),
                            name: 'name',
                            labelWidth: 40
                        },
                        '->',
                        {
                            xtype: 'button',
                            text: i18n.getKey('search'),
                            handler: function () {
                                var items = this.ownerCt.items.items;
                                controller.search(items, roundPointTypesStore);
                            },
                            width: 80
                        },
                        {
                            xtype: 'button',
                            text: i18n.getKey('clear'),
                            handler: function () {
                                var items = this.ownerCt.items.items;
                                controller.clearParams(items, roundPointTypesStore);
                            },
                            width: 80
                        }
                    ]
                },
                bbar: Ext.create('Ext.PagingToolbar', {
                    store: roundPointTypesStore,
                    displayInfo: true, // 是否 ? 示， 分 ? 信息
                    displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                    emptyMsg: i18n.getKey('noData')
                })
            }
        };
        var materialCombo = {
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
            allowBlank: false,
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
            ],
            extraListeners: {
                beforeselect: {
                    fn: function (selectModel, node, rowIndex) {
                        if (this.bomItemType == 'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem' && node.getData().clazz != 'com.qpp.qris.eds.domain.material.MMU') {
                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('完备件仅可以选择mmu类型的物料'));
                            return false;
                        }
                    },
                    scope: {bomItemType: me.bomItemType},
                    options: {
                        single: false

                    }
                }
            }

        };
        var name = {
            xtype: 'textfield',
            name: 'name',
            itemId: 'name',
            allowBlank: false,
            fieldLabel: i18n.getKey('name')
        };
        var description = {
            xtype: 'textarea',
            name: 'description',
            itemId: 'description',
            fieldLabel: i18n.getKey('description')
        };
        var clazz = {
            xtype: 'combo',
            name: 'clazz',
            itemId: 'clazz',
            id: 'clazz',
            readOnly: true,
            fieldStyle: 'background-color:silver',
            fieldLabel: i18n.getKey('type'),
            value: me.bomItemType != null ? me.bomItemType : '',
            store: Ext.create('Ext.data.Store', {
                fields: ['name', 'value'],
                data: [
                    {
                        name: '完备件',
                        value: 'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem'
                    },
                    {
                        name: '可选件',
                        value: 'com.qpp.qris.eds.domain.bomitem.OptionalMBomItem'
                    },
                    {
                        name: '待定件',
                        value: 'com.qpp.qris.eds.domain.bomitem.UnassignedMBomItem'
                    }
                ]
            }),
            displayField: 'name',
            valueField: 'value',
            queryMode: 'local'
        };
        var isPrimary = {
            xtype: 'radiogroup',
            name: 'isPrimary',
            fieldLabel: i18n.getKey('isPrimary'),
            itemId: 'isPrimary',
            defaults: {
                flex: 1
            },
            layout: 'hbox',
            items: [
                {boxLabel: i18n.getKey('true'), name: 'isPrimary', inputValue: true},
                {boxLabel: i18n.getKey('false'), name: 'isPrimary', inputValue: false, checked: true}
            ]
        };
        me.items = [];
        me.listeners = {
            beforerender: function (comp) {
                if (!Ext.isEmpty(me.record)) {
                    var type = me.record.get('type');
                    if (type == 'CompleteMBomItem') {
                        comp.add(clazz, name, quantity, isPrimary, materialCombo, roundPointTypes, description);
                    } else if (type == 'SingleBOMItem' || type == 'MultiBOMItem') {
                        if (me.materialScopeType == 'com.qpp.qris.eds.domain.materialScope.SingleMaterialScope') {
                            comp.add(clazz, name, quantity, isPrimary, materialCombo, roundPointTypes, description);
                        } else {
                            comp.add(clazz, name, quantity, isPrimary, roundPointTypes, description);
                        }
                    }
                } else {
                    if (me.bomItemType == 'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem') {
                        comp.add(clazz, name, quantity, isPrimary, materialCombo, roundPointTypes, description);
                    } else if (me.bomItemType == 'com.qpp.qris.eds.domain.bomitem.MultiBOMItem' || me.bomItemType == 'com.qpp.qris.eds.domain.bomitem.SingleBOMItem') {
                        if (me.materialScopeType == 'com.qpp.qris.eds.domain.materialScope.SingleMaterialScope') {
                            comp.add(clazz, name, quantity, isPrimary, materialCombo, roundPointTypes, description);
                        } else {
                            comp.add(clazz, name, quantity, isPrimary, roundPointTypes, description);
                        }
                    }
                }
            },
            afterrender: function () {
                var me = this;
                me.setValue();
            }
        };

        me.title = i18n.getKey('information');

        me.callParent(arguments);

    },
    refreshData: function (data) {
        var displayType = {
            MaterialSpu: 'MMU',
            MaterialType: 'MMT'
        };
        var me = this;
        Ext.Array.each(me.items.items, function (item) {

        });

    },
    getValue: function () {
        var me = this;
        if (me.isValid()) {
            /*var lm = me.ownerCt.setLoading();*/
            console.log(data)
            var data = {};
            for (var i = 0; i < me.items.items.length; i++) {
                var item = me.items.items[i];
                if (item.xtype == 'radiogroup') {
                    data[item.getName()] = item.getValue()[item.getName()];
                } else if (item.name == 'roundPointTypes') {
                    data[item.getName()] = item.getArrayValue();
                } else {
                    data[item.getName()] = item.getValue();
                }
            }
            if (data.clazz == 'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem') {
                var displayMaterial = data.displayMaterial;
                data.material = {clazz: displayMaterial['clazz'], idReference: displayMaterial['_id']};
            } else {
                if (me.materialScopeType == 'com.qpp.qris.eds.domain.materialScope.SingleMaterialScope') {
                    var displayMaterial = data.displayMaterial;
                    data.materialScope = {
                        clazz: 'com.qpp.qris.eds.domain.materialScope.SingleMaterialScope',
                        mm: {clazz: displayMaterial['clazz'], idReference: displayMaterial['_id']}
                    }
                }
            }
            if (data.quantityDesc.clazz == 'com.qpp.qris.eds.domain.quantity.LiteralQuantityDesc') {
                data.qty = data.quantityDesc.quantity;
            } else if (Ext.isEmpty(data.quantityDesc.clazz)) {
                delete data.quantityDesc;
            }
            return data
        }
    },
    setValue: function () {
        var me = this;
        //抽出需要使用到uxtreecomhaspaging的组件字段
        if (!Ext.isEmpty(me.record)) {
            me.form.loadRecord(me.record);
            var quantityDesc = me.record.data.quantityDesc;
            if (me.record.get('clazz') == 'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem') {
                var itemMaterialValue = me.record.data.material;
                me.getComponent('displayMaterial').setInitialValue(itemMaterialValue.idReference);
            } else {
                if (me.record.get('materialScope').clazz == 'com.qpp.qris.eds.domain.materialScope.SingleMaterialScope') {
                    me.getComponent('displayMaterial').setInitialValue(me.record.get('materialScope').mm.idReference);
                }
            }
            var roundPointTypes = me.getComponent('roundPointTypes');
            if (roundPointTypes) {
                roundPointTypes.setValue(me.record.get('roundPointTypes'));
            }
            if (quantityDesc) {
                var qtyContainer = me.getComponent('quantityDesc');
                var quantity = qtyContainer.getComponent('quantity');
                var numerator = qtyContainer.getComponent('numerator');
                var denominator = qtyContainer.getComponent('denominator');
                var clazz = qtyContainer.getComponent('clazz');
                clazz.setValue(quantityDesc.clazz);
                quantityDesc.quantity ? quantity.setValue(quantityDesc.quantity) : null;
                quantityDesc.numerator ? numerator.setValue(quantityDesc.numerator) : null;
                quantityDesc.denominator ? denominator.setValue(quantityDesc.denominator) : null;
            }
            var isPrimary = me.record.data.isPrimary;
            var isPrimaryField = me.getComponent('isPrimary');
            var object = JSON.parse('{"isPrimary":' + isPrimary + ' }');
            isPrimaryField.setValue(object);
        }
    }

});
