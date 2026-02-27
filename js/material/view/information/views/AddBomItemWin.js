Ext.Loader.syncRequire(['Ext.ux.form.GridField',
    'CGP.material.model.BomItem',
    'CGP.material.override.NodeInterface',
    'CGP.material.override.Model',
    'CGP.material.model.Material',
    'CGP.common.field.QuantityDesc',
    'CGP.material.store.Material',
    'CGP.material.override.TreeStore',
    'CGP.common.field.MaterialSelectField',
    'CGP.product.store.ProductStoreV2',
    'CGP.common.field.ProductGridCombo',
    'CGP.product.view.productconfig.productbomconfig.store.ProductBomConfigStore'
]);
Ext.define('CGP.material.view.information.views.AddBomItemWin', {
    extend: 'Ext.window.Window',
    modal: true,
    layout: 'fit',
    bomItemType: null,
    editOrNew: null,
    minHeight: 250,
    materialData: null,
    isCanSave: false,//是否能保存
    /**
     * 获取到当前配置
     * @returns {null|*}
     */
    getValue: function () {
        var me = this;
        var items = me.form.items.items;
        var data = me.form.getValues();
        if (!Ext.isEmpty(data.min)) {
            data.range = {
                min: data.min,
                max: data.max,
                clazz: 'com.qpp.cgp.domain.bom.bomitem.UnassignBOMItemItemRange'
            }
        }
        delete data.min;
        delete data.max;
        delete data.editBtn;
        delete data.selectTypeBtn;
        delete data.quantityType;
        if (me.quantityType == 'Fix') {
            data.quantity = me.form.getComponent('quantityContainer').getComponent('numberType').getValue();
            delete data.quantityDesc;
        } else {
            delete data.quantity;
            data.quantityDesc = me.quantityDesc;
        }
        var singleMaterialBomConfigs = me.form.getComponent('singleMaterialBomConfigs');
        var relateMaterialGrid = me.form.getComponent('relateMaterialGrid');

        var singleMaterialBomConfigsData = singleMaterialBomConfigs?.getValue();
        var relateMaterialGridData = relateMaterialGrid?.getSubmitValue();
        if (!Ext.Object.isEmpty(singleMaterialBomConfigsData)) {
            //产品物料的固定件
            if (!Ext.Object.isEmpty(singleMaterialBomConfigsData)) {
                data.materialBomConfigs = [{
                    materialId: singleMaterialBomConfigsData.material._id,
                    productConfigBomId: singleMaterialBomConfigsData.productConfigBom.id
                }];
                data.materialBomConfigDTOS = [{
                    productDTO: singleMaterialBomConfigsData.product,
                    productConfigBom: singleMaterialBomConfigsData.productConfigBom,
                    material: singleMaterialBomConfigsData.material,
                }];
                data.itemMaterial = {
                    idReference: 'Material',
                    _id: singleMaterialBomConfigsData.material._id,
                    clazz: singleMaterialBomConfigsData.material.clazz
                };
                delete data.product;
                delete data.productConfigBom;
                delete data.material;
            }
        } else if (!Ext.Object.isEmpty(relateMaterialGridData)) {
            //把数组里面的数据重新组成
            //第一个数据放到itemMaterial，其他的放到optionalMaterials
            var materialArr = [];
            data.materialBomConfigs = [];
            data.materialBomConfigDTOS = [];
            relateMaterialGridData.map(function (item) {
                if (item.materialSource == 'normal') {
                    materialArr.push(item.displayMaterial);
                } else if (item.materialSource == 'productMaterial') {
                    materialArr.push(item.singleMaterialBomConfigs.material);
                    data.materialBomConfigs.push({
                        materialId: item.singleMaterialBomConfigs.material._id,
                        productConfigBomId: item.singleMaterialBomConfigs.productConfigBom.id
                    });
                    data.materialBomConfigDTOS.push({
                        productDTO: item.singleMaterialBomConfigs.product,
                        productConfigBom: item.singleMaterialBomConfigs.productConfigBom,
                        material: item.singleMaterialBomConfigs.material,
                    });
                }
            });
            data.itemMaterial = materialArr[0];
            var subArr = materialArr.splice(1);
            data.optionalMaterials = subArr;
            delete data.relateMaterialGrid;
        } else {
            //如果普通固定件处理
            var materialName;
            Ext.Array.each(items, function (item) {
                if (item.name == 'displayMaterial') {
                    materialName = item.getRawValue();
                }
            });
            //现在返回的是一个对象
            data.itemMaterial = {
                _id: data.displayMaterial['_id'],
                clazz: data.displayMaterial['clazz'],
                idReference: 'Material'
            };
        }
        if (Ext.isEmpty(me.record)) {
            //这是添加的代码操作
            var bomItemId = JSGetCommonKey();
            if (bomItemId) {
                var bomItemIdStr = bomItemId.toString();
                data._id = bomItemIdStr;
                if (data.optionalMaterials) {
                    var optionalMaterials = data.optionalMaterials;
                    var optionalArr = [];
                    Ext.Array.each(optionalMaterials, function (item) {
                        optionalArr.push({
                            _id: item["_id"],
                            idReference: 'Material',
                            clazz: item["clazz"]
                        })
                    });
                }
                data.optionalMaterials = optionalArr;
            } else {
                return null;
            }
        }
        return data;
    },
    constructor: function () {
        var me = this;
        me.initConfig(arguments);
        me.bbar = me.bbar || [
            '->',
            {
                xtype: 'button',
                text: i18n.getKey('confirm'),
                disabled: me.isCanSave,
                handler: function () {
                    if (me.form.isValid()) {
                        var lm = me.setLoading();
                        var data = me.getValue();
                        if (Ext.isEmpty(data)) {
                            return;
                        }
                        console.log(data);
                        if (Ext.isEmpty(me.record)) {//这是添加的代码操作
                            me.store.add(data);
                            //创建对应bomItem类型的store
                            var FixedBOMItemGridStore = Ext.data.StoreManager.getByKey('FixedBOMItemGridStore');
                            var UnassignBOMItemGridStore = Ext.data.StoreManager.getByKey('UnassignBOMItemGridStore');
                            var OptionalBOMItemGridStore = Ext.data.StoreManager.getByKey('OptionalBOMItemGridStore');
                            //添加记录
                            if (data.clazz == 'com.qpp.cgp.domain.bom.bomitem.UnassignBOMItem') {
                                UnassignBOMItemGridStore.add(data);
                            } else if (data.clazz == 'com.qpp.cgp.domain.bom.bomitem.FixedBOMItem') {
                                FixedBOMItemGridStore.add(data);
                            } else if (data.clazz == 'com.qpp.cgp.domain.bom.bomitem.OptionalBOMItem') {
                                OptionalBOMItemGridStore.add(data);
                            }
                        } else {//这是修改的代码操作
                            var supStoreRecord = '';
                            var displayMaterial = data.displayMaterial;
                            var supStore = Ext.data.StoreManager.getByKey('BomItem');
                            for (var i = 0; i < supStore.getCount(); i++) {
                                supStoreRecord = supStore.getAt(i);
                                if (supStoreRecord.get('_id') == me.record.get('_id')) {
                                    break;
                                }
                            }
                            me.record.beginEdit();
                            Ext.Object.each(data, function (key, value) {
                                if (key === 'displayMaterial') {
                                    var itemMaterial = {
                                        _id: displayMaterial['_id'],
                                        clazz: displayMaterial['clazz'],
                                        idReference: 'Material'
                                    };
                                    me.record.set('itemMaterial', itemMaterial);
                                    supStoreRecord.set('itemMaterial', itemMaterial);
                                } else {
                                    if (me.quantityType == 'Fix') {
                                        if (key == 'quantity') {
                                            me.record.set('quantityDesc', undefined);
                                            supStoreRecord.set('quantityDesc', undefined);
                                        }
                                        me.record.set(key, value);
                                        supStoreRecord.set(key, value);
                                    } else {
                                        if (key == 'quantityDesc') {
                                            me.record.set('quantity', undefined);
                                            supStoreRecord.set('quantity', undefined);
                                        }
                                        me.record.set(key, value);
                                        supStoreRecord.set(key, value);
                                    }
                                }
                            })
                            me.record.endEdit();
                        }
                        lm.hide();
                        me.close();
                    }
                }
            },
            {
                xtype: 'button',
                text: i18n.getKey('cancel'),
                handler: function () {
                    me.close();
                }
            }];
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey(me.editOrNew) + i18n.getKey("bomItem");
        var controller = Ext.create('CGP.material.controller.Controller');
        if (me.editOrNew == 'add') {
            me.quantityType = 'Fix';
        } else {
            if (!Ext.isEmpty(me.record.get('quantityDesc'))) {
                me.quantityType = 'QuantityDesc'
            } else {
                me.quantityType = 'Fix'
            }
        }
        me.quantityDesc = me.record == null ? null : me.record.get('quantityDesc');
        var store1 = Ext.create('CGP.material.store.Material', {
            root: me.rootNode,
        });
        var store2 = Ext.create('CGP.material.store.Material', {
            root: me.rootNode,
        });
        store2.on('load', function (store, node, records) {
            Ext.each(records, function (record) {
                record.set('checked', false);
            })
        });
        var productStore = Ext.create('CGP.product.store.ProductStoreV2', {});
        var productBomStore = Ext.create('CGP.product.view.productconfig.productbomconfig.store.ProductBomConfigStore', {
            params: {},
            autoLoad: false,
        });
        var quantity = {
            xtype: 'uxfieldcontainer',
            fieldLabel: i18n.getKey('quantity') + '(' + me.quantityType + ')',
            itemId: 'quantityContainer',
            layout: 'hbox',
            defaults: {},
            labelAlign: 'left',
            name: 'quantityContainer',
            listeners: {},
            items: [
                {
                    xtype: 'numberfield',
                    fieldLabel: false,
                    name: 'quantity',
                    flex: 1,
                    minValue: 1,
                    allowBlank: me.bomItemType != 'com.qpp.cgp.domain.bom.bomitem.FixedBOMItem',
                    value: me.record == null ? 1 : me.record.get('quantity'),
                    itemId: 'numberType'
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('compile'),
                    itemId: 'quantityDesc',
                    flex: 1,
                    name: 'editBtn',
                    handler: function (btn) {
                        var container = btn.ownerCt;
                        var form = container.ownerCt;
                        var AddBomItemWin = form.ownerCt;
                        var selectWin = Ext.create('Ext.window.Window', {
                            modal: true,
                            constrain: true,
                            layout: 'fit',
                            title: i18n.getKey('quantityDesc'),
                            items: [
                                {
                                    xtype: 'errorstrickform',
                                    border: false,
                                    title: false,
                                    items: [{
                                        itemId: 'quantityDesc',
                                        name: 'quantityDesc',
                                        xtype: 'quantitydesc'
                                    }]
                                }
                            ],
                            bbar: {
                                xtype: 'bottomtoolbar',
                                saveBtnCfg: {
                                    handler: function (btn) {
                                        var win = btn.ownerCt.ownerCt;
                                        var form = win.items.items[0];
                                        if (form.isValid()) {
                                            var data = form.getValue();
                                            console.log(data);
                                            AddBomItemWin.quantityDesc = data.quantityDesc;
                                            win.close();
                                        }
                                    }
                                }
                            },
                            listeners: {
                                afterrender: function () {
                                    var me = this;
                                    if (AddBomItemWin.quantityDesc) {
                                        var form = me.items.items[0];
                                        var quantityDesc = form.getComponent('quantityDesc');
                                        quantityDesc.setValue(AddBomItemWin.quantityDesc);
                                    }
                                }
                            }
                        });
                        selectWin.show();
                    }
                },
                {
                    xtype: 'textfield',
                    hidden: true,
                    itemId: 'quantityType',
                    name: 'quantityType',
                    listeners: {
                        change: function (comp, newValue, oldValue) {
                            var container = comp.ownerCt;
                            var numberType = container.getComponent('numberType');
                            var quantityDesc = container.getComponent('quantityDesc');
                            if (newValue == 'QuantityDesc') {
                                numberType.setVisible(false);
                                numberType.allowBlank = true;
                                numberType.setDisabled(true);
                                quantityDesc.setVisible(true);
                            } else {
                                numberType.setVisible(true);
                                numberType.allowBlank = false;
                                numberType.setDisabled(false);
                                quantityDesc.setVisible(false);
                            }
                        },
                        render: function (comp) {
                            comp.setValue(me.quantityType);
                        }
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('modify') + i18n.getKey('type'),
                    margin: '0 0 0 10',
                    hidden: me.quantityType == 'Fix',
                    name: 'selectTypeBtn',
                    handler: function () {
                        var container = this.ownerCt;
                        var quantityTypeComp = container.getComponent('quantityType');
                        var numberType = container.getComponent('numberType');
                        var quantityDesc = container.getComponent('quantityDesc');
                        Ext.create('Ext.window.Window', {
                            width: 350,
                            height: 150,
                            modal: true,
                            layout: 'fit',
                            title: i18n.getKey('choice') + i18n.getKey('type'),
                            items: [
                                {
                                    xtype: 'form',
                                    border: false,
                                    title: false,
                                    padding: 10,
                                    items: [
                                        {
                                            xtype: 'combo',
                                            width: 300,
                                            editable: false,
                                            itemId: 'typeCombo',
                                            allowBlank: false,
                                            fieldLabel: i18n.getKey('type'),
                                            store: Ext.create('Ext.data.Store', {
                                                fields: ['name', 'value'],
                                                data: [
                                                    {name: 'Fix', value: 'Fix'},
                                                    {name: 'QuantityDesc', value: 'QuantityDesc'}
                                                ]
                                            }),
                                            displayField: 'name',
                                            valueField: 'value',
                                            queryMode: 'local'
                                        }
                                    ]
                                }
                            ],
                            bbar: ['->', {
                                xtype: 'button',
                                text: i18n.getKey('confirm'),
                                iconCls: 'icon_agree',
                                handler: function () {
                                    var win = this.ownerCt.ownerCt;
                                    var combo = win.down('form').getComponent('typeCombo');
                                    quantityTypeComp.setValue(combo.getValue());
                                    me.quantityType = combo.getValue();
                                    container.setFieldLabel(i18n.getKey('quantity') + '(' + me.quantityType + ')');
                                    win.close();
                                }
                            }, {
                                xtype: 'button',
                                text: i18n.getKey('cancel'),
                                iconCls: 'icon_cancel',
                                handler: function () {
                                    var win = this.ownerCt.ownerCt;
                                    win.close();
                                }
                            }]
                        }).show();
                    }
                }
            ],
            getValue: function (data) {
                var me = this;
                var data = {};
                var items = me.down('form').items.items;
                Ext.Array.each(items, function (item) {
                    data[item.name] = item.getValue();
                });
                return data;
            },
            setValue: function (data) {
                var me = this;
                if (data) {
                    range.setValue(me.record.get('range'));
                    var items = me.down('form').items.items;
                    Ext.Array.each(items, function (item) {
                        if (item.xtype == 'uxfieldcontainer') {
                            item.down('form').on('afterlayout', function () {
                                item.setValue(data[item.name]);
                            })
                        } else {
                            if (data) {
                                item.setValue(data[item.name])
                            }
                        }
                        //item.setValue(data[item.name])
                    })
                }
            }
        };
        var materialCombo = {
            xtype: 'materialselectfield',
            name: 'displayMaterial',
            store: store1,
            fieldLabel: i18n.getKey('itemMaterial'),
            itemId: 'displayMaterial',
            rootVisible: me.rootVisible,
            multiselect: false,
            useRawValue: true,
            selType: 'rowmodel',
            /*          现在固定件也可选SMT
                        vtype: (me.materialData.type == 'MaterialSpu' ? 'onlySMU' : null),
            */
            diySetValue: function (data) {
                var me = this;
                if (data) {
                    me.setInitialValue(data);
                }
            }
        };
        var multiMaterialCombo = {
            xtype: 'materialselectfield',
            name: 'optionalMaterials',
            useRawValue: true,
            fieldLabel: i18n.getKey('optionalMaterials'),
            itemId: 'optionalMaterials',
            store: store2,
            isObj: true,
            allowBlank: true,
            rootVisible: me.rootVisible,
            multiselect: true,
            diySetValue: function (data) {
                var me = this;
                if (data) {
                    me.setInitialValue(data);
                }
            }
        };
        var id = {
            xtype: 'textfield',
            name: '_id',
            itemId: 'id',
            fieldLabel: i18n.getKey('id')
        };
        var sourceBomItemId = {
            xtype: 'textfield',
            name: 'sourceBomItemId',
            hidden: true,
            allowBlank: true,
            itemId: 'sourceBomItemId',
            fieldLabel: i18n.getKey('sourceBomItemId')
        };
        var minField = {
            name: 'min',
            xtype: 'numberfield',
            itemId: 'min',
            id: 'min',
            minValue: 0,
            listeners: {
                change: function (field, record, index) {
                    field.setMaxValue(Ext.getCmp('max').getValue());
                }
            },
            fieldLabel: i18n.getKey('minValue'),
            allowBlank: false
        };
        var maxField = {
            name: 'max',
            xtype: 'numberfield',
            itemId: 'max',
            minValue: 1,
            id: 'max',
            listeners: {
                change: function (field, record, index) {
                    field.setMinValue(Ext.getCmp('min').getValue());
                }
            },
            fieldLabel: i18n.getKey('maxValue'),
            allowBlank: false
        };
        var name = {
            xtype: 'textfield',
            name: 'name',
            itemId: 'name',
            fieldLabel: i18n.getKey('name')
        };
        var quantityStrategy = {
            xtype: 'combo',
            valueField: 'value',
            displayField: 'name',
            store: Ext.create('Ext.data.Store', {
                fields: ['name', 'value'],
                data: [
                    {
                        name: 'basic',
                        value: 'basic'
                    },
                    {
                        name: 'radio',
                        value: 'radio'
                    }
                ]
            }),
            editable: false,
            queryMode: 'local',
            value: 'basic',
            hidden: true,
            name: 'quantityStrategy',
            itemId: 'quantityStrategy',
            fieldLabel: i18n.getKey('quantityStrategy')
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
                        name: '固定件',
                        value: 'com.qpp.cgp.domain.bom.bomitem.FixedBOMItem'
                    },
                    {
                        name: '可选件',
                        value: 'com.qpp.cgp.domain.bom.bomitem.OptionalBOMItem'
                    },
                    {
                        name: '待定件',
                        value: 'com.qpp.cgp.domain.bom.bomitem.UnassignBOMItem'
                    }
                ]
            }),
            displayField: 'name',
            valueField: 'value',
            queryMode: 'local'
        };
        var range = {
            xtype: 'uxfieldcontainer',
            fieldLabel: i18n.getKey('range'),
            name: 'range',
            itemId: 'range',
            items: [
                {
                    name: 'min',
                    xtype: 'numberfield',
                    itemId: 'min',
                    id: 'min',
                    labelWidth: 50,
                    minValue: 0,
                    listeners: {
                        change: function (field, record, index) {
                            field.setMaxValue(Ext.getCmp('max').getValue());
                        }
                    },
                    fieldLabel: i18n.getKey('minValue'),
                    allowBlank: false
                },
                {
                    name: 'max',
                    xtype: 'numberfield',
                    itemId: 'max',
                    labelWidth: 50,
                    minValue: 1,
                    id: 'max',
                    listeners: {
                        change: function (field, record, index) {
                            field.setMinValue(Ext.getCmp('min').getValue());
                        }
                    },
                    fieldLabel: i18n.getKey('maxValue'),
                    allowBlank: false
                }
            ]
        };
        var materialSource = {
            xtype: 'combo',
            itemId: 'materialSource',
            name: 'materialSource',
            valueField: 'value',
            displayField: 'display',
            editable: false,
            fieldLabel: '物料来源',
            tipInfo: '普通物料：物料库中所有的物料<br> 产品物料:产品配置中,Bom配置上关联的物料',
            value: 'normal',
            store: {
                xtype: 'store',
                fields: ['value', 'display'],
                data: [
                    {
                        value: 'normal',
                        display: '普通物料'
                    },
                    {
                        value: 'productMaterial',
                        display: '产品物料'
                    }]
            },
            listeners: {
                change: function (field, newValue, oldValue) {
                    var form = field.ownerCt;
                    var displayMaterial = form.getComponent('displayMaterial');
                    var productBomMaterial = form.getComponent('singleMaterialBomConfigs');
                    displayMaterial.setVisible(newValue == 'normal');
                    productBomMaterial.setVisible(newValue == 'productMaterial');
                    displayMaterial.setDisabled(newValue != 'normal');
                    productBomMaterial.setDisabled(newValue != 'productMaterial');
                }
            }
        };
        var productBomMaterial = {
            xtype: 'uxfieldcontainer',
            itemId: 'singleMaterialBomConfigs',
            name: 'singleMaterialBomConfigs',
            fieldLabel: '物料信息',
            hidden: true,
            disabled: true,
            items: [
                {
                    xtype: 'productgridcombo',
                    itemId: 'product',
                    name: 'product',
                    fieldLabel: i18n.getKey('产品'),
                    allowBlank: false,
                    displayField: 'name',
                    valueField: 'id',
                    store: productStore,
                    productType: null,
                    valueType: 'recordData',
                    diySetValue: function (data) {
                        var me = this;
                        if (data) {
                            me.setValue(data);
                        }
                    },
                    diyGetValue: function () {
                        return this.getArrayValue();
                    },
                    listeners: {
                        change: function (field, newValue, oldValue) {
                            var value = field.getArrayValue();
                            var bomId = field.ownerCt.getComponent('productConfigBom');
                            var material = field.ownerCt.getComponent('material');
                            bomId.setDisabled(false);
                            bomId.store.proxy.url = adminPath + 'api/productConfigBoms/productId';
                            window.aimProudctId = value.id;
                            if (!Ext.isEmpty(oldValue)) {
                                bomId.setValue();
                                material.setValue();
                            }
                        }
                    }
                },
                {
                    xtype: 'gridcombo',
                    itemId: 'productConfigBom',
                    name: 'productConfigBom',
                    allowBlank: false,
                    fieldLabel: i18n.getKey('Bom配置'),
                    displayField: 'id',
                    valueField: 'id',
                    store: productBomStore,
                    editable: false,
                    valueType: 'recordData',
                    disabled: true,
                    matchFieldWidth: false,
                    filterCfg: {
                        minHeight: 80,
                        layout: {
                            type: 'column',
                            columns: 2
                        },
                        items: [
                            {
                                name: 'id',
                                xtype: 'numberfield',
                                hideTrigger: true,
                                isLike: false,
                                fieldLabel: i18n.getKey('id'),
                                itemId: 'id'
                            },
                            {
                                name: "status",
                                xtype: "combo",
                                editable: false,
                                store: Ext.create('Ext.data.Store', {
                                    fields: [
                                        {name: 'name', type: 'string'},
                                        {name: 'value', type: 'int'}
                                    ],
                                    data: [
                                        {name: '草稿', value: 1},
                                        {name: '测试', value: 2},
                                        {name: '上线', value: 3}
                                    ]
                                }),
                                fieldLabel: i18n.getKey('status'),
                                displayField: 'name',
                                valueField: 'value',
                                queryMode: 'local',
                                itemId: 'status'
                            },
                            {
                                name: 'productId',
                                xtype: 'hiddenfield',
                                fieldLabel: i18n.getKey('productId'),
                                itemId: 'productId',
                                diyGetValue: function () {
                                    return window.aimProudctId;
                                }
                            },
                            {
                                xtype: 'textfield',
                                name: 'versionedAttribute._id',
                                isLike: false,
                                fieldLabel: i18n.getKey('属性版本编号'),
                                itemId: 'versionedAttribute._id',
                            }
                        ]
                    },
                    gridCfg: {
                        store: productBomStore,
                        height: 350,
                        width: 800,
                        columns: [
                            {
                                text: i18n.getKey('id'),
                                dataIndex: 'id',
                                itemId: 'id',
                                sortable: true,
                                width: 100
                            },
                            {
                                text: i18n.getKey('status'),
                                dataIndex: 'status',
                                itemId: 'status',
                                renderer: function (value, metaData, record) {
                                    var status = {'0': '删除', '1': '草稿', '2': '测试', '3': '上线'};
                                    return status[value];
                                }
                            },
                            {
                                text: i18n.getKey('configVersion'),
                                dataIndex: 'configVersion',
                                itemId: 'configVersion',
                                renderer: function (value) {
                                    return '<font color="green">' + value + '</font>'
                                }
                            },
                            {
                                text: i18n.getKey('物料信息'),
                                dataIndex: 'material',
                                itemId: 'material',
                                width: 200,
                                renderer: function (value) {
                                    return value.name + '<' + value._id + '>'
                                }
                            },
                            {
                                text: i18n.getKey('属性版本'),
                                dataIndex: 'versionedProductAttributeId',
                                itemId: 'versionedProductAttributeId',
                                flex: 1,
                                renderer: function (value) {
                                    return value;
                                }
                            },

                        ],
                        bbar: {
                            xtype: 'pagingtoolbar',
                            store: productBomStore,
                        }
                    },
                    listeners: {
                        expand: function () {
                            var me = this;
                            me.store.load();
                        },
                        change: function (field, newValue, oldValue) {
                            var value = field.getArrayValue();
                            if (value) {
                                var material = field.ownerCt.getComponent('material');
                                value.material ? material.diySetValue(value.material) : null;
                            }
                        }
                    },
                    diySetValue: function (data) {
                        var me = this;
                        if (data) {
                            me.setValue(data);
                        }
                    },
                },
                {
                    xtype: 'textfield',
                    name: 'material',
                    itemId: 'material',
                    readOnly: true,
                    material: null,
                    fieldStyle: 'background-color:silver',
                    fieldLabel: i18n.getKey('material'),
                    diySetValue: function (data) {
                        var me = this;
                        me.material = data;
                        if (data) {
                            me.setValue(data.name + '(' + data._id + ')');
                        } else {
                            me.setValue();
                        }
                    },
                    diyGetValue: function () {
                        var me = this;
                        return me.material;
                    }
                }
            ],
        };
        /**
         * 拆成itemMaterial和 optionalMaterials
         * @type {{xtype: string}}
         * materialBomConfigDTOS
         */
        var relateMaterialGrid = {
            xtype: 'gridfieldwithcrudv2',
            itemId: 'relateMaterialGrid',
            name: 'relateMaterialGrid',
            width: 600,
            allowBank: false,
            fieldLabel: '可选物料',
            winTitle: i18n.getKey('可选物料'),
            gridConfig: {
                store: {
                    xtype: 'store',
                    fields: ['materialSource', 'displayMaterial', 'singleMaterialBomConfigs'],
                    proxy: {
                        type: 'memory'
                    },
                    data: []
                },
                columns: [
                    {
                        text: i18n.getKey('物料编号'),
                        renderer: function (value, metaData, record) {
                            var materialInfo = {};
                            var materialSource = record.get('materialSource');
                            var displayMaterial = record.get('displayMaterial');
                            var singleMaterialBomConfigs = record.get('singleMaterialBomConfigs');
                            if (materialSource == 'normal') {
                                materialInfo = displayMaterial;
                            } else {
                                materialInfo = singleMaterialBomConfigs.material;
                            }
                            return materialInfo._id;
                        }
                    },
                    {
                        text: i18n.getKey('类型'),
                        renderer: function (value, metaData, record) {
                            var materialSource = record.get('materialSource');
                            if (materialSource == 'normal') {
                                return '普通物料';
                            } else {
                                return '产品物料';
                            }
                        }
                    },
                    {
                        text: i18n.getKey('额外信息'),
                        flex: 1,
                        renderer: function (value, metaData, record) {
                            var materialSource = record.get('materialSource');
                            var singleMaterialBomConfigs = record.get('singleMaterialBomConfigs');
                            if (materialSource == 'normal') {
                            } else {
                                return 'productId:' + singleMaterialBomConfigs.product.id + '<br>' +
                                    'bomConfigId:' + singleMaterialBomConfigs.productConfigBom.id + '<br>';
                            }
                        }
                    }
                ],
            },
            winConfig: {
                formConfig: {
                    items: [
                        materialSource,
                        materialCombo,
                        productBomMaterial
                    ]
                },
            },
            diyGetValue: function () {
                var me = this;
                return me.getSubmitValue();
            },
            diySetValue: function (data) {
                var me = this;
                me.setSubmitValue(data);
            }
        };
        me.items = [
            {
                xtype: 'errorstrickform',
                id: 'bomItemForm',
                border: false,
                autoScroll: true,
                useForEach: true,
                defaults: {
                    width: 350,
                    margin: '10 25 10 25',
                    allowBlank: false
                },
                listeners: {
                    beforerender: function (comp) {
                        var bomItemTyp = '';
                        if (!Ext.isEmpty(me.record)) {
                            bomItemTyp = me.record.get('clazz');
                        } else {
                            bomItemTyp = me.bomItemType;
                        }
                        if (bomItemTyp == 'com.qpp.cgp.domain.bom.bomitem.FixedBOMItem') {
                            comp.add(clazz, name, sourceBomItemId, quantityStrategy, quantity, materialSource, materialCombo, productBomMaterial);
                        } else if (bomItemTyp == 'com.qpp.cgp.domain.bom.bomitem.OptionalBOMItem') {
                            comp.add(clazz, name, sourceBomItemId, quantityStrategy, quantity, relateMaterialGrid,/* materialCombo, multiMaterialCombo*/);
                        } else if (bomItemTyp == 'com.qpp.cgp.domain.bom.bomitem.UnassignBOMItem') {
                            comp.add(clazz, name, sourceBomItemId, quantityStrategy, quantity, range, relateMaterialGrid,/*materialCombo, multiMaterialCombo, */);
                        }
                    }
                },
                items: []
            }
        ];
        me.callParent(arguments);
        me.form = me.down('form');
        if (me.record) {
            me.on('afterrender', function () {
                setTimeout(function () {
                    var data = Ext.clone(me.record.data);
                    //物料来源，和relateMaterialGrid进行特殊处理
                    if (data.clazz == 'com.qpp.cgp.domain.bom.bomitem.FixedBOMItem') {
                        //固定件的特殊处理
                        if (data.materialBomConfigs && data.materialBomConfigs.length > 0) {
                            data.materialSource = 'productMaterial';
                            data.displayMaterial = data.itemMaterial;
                            if (data.materialBomConfigDTOS && data.materialBomConfigDTOS.length > 0) {
                                data.singleMaterialBomConfigs = {
                                    product: data.materialBomConfigDTOS[0].productDTO,
                                    material: data.materialBomConfigDTOS[0].material,
                                    productConfigBom: data.materialBomConfigDTOS[0].productConfigBom
                                }
                            }
                        } else {
                            data.materialSource = 'normal';
                            data.displayMaterial = data.itemMaterial;
                        }
                    } else {
                        //待定价和可选件的特殊处理
                        me.setWidth(700);
                        var allMaterialArr = [];
                        data.relateMaterialGrid = [];
                        allMaterialArr.push(data.itemMaterial);
                        allMaterialArr = allMaterialArr.concat(data.optionalMaterials);
                        allMaterialArr.map(function (item) {
                            //判断该物料是否是产品物料
                            var materialSource = 'normal';
                            var singleMaterialBomConfigs = null;
                            if (data.materialBomConfigDTOS) {
                                data.materialBomConfigDTOS.map(function (materialBomConfig) {
                                    if (materialBomConfig.material._id == item._id) {
                                        materialSource = 'productMaterial';
                                        singleMaterialBomConfigs = {
                                            product: materialBomConfig.productDTO,
                                            material: materialBomConfig.material,
                                            productConfigBom: materialBomConfig.productConfigBom
                                        };
                                    }
                                })
                            }
                            data.relateMaterialGrid.push({
                                materialSource: materialSource,
                                singleMaterialBomConfigs: singleMaterialBomConfigs,
                                displayMaterial: item
                            });
                        })
                    }

                    me.form.setValue(data);
                }, 500);

                //抽出需要使用到uxtreecomhaspaging的组件字段
                /* var optionalMaterialsValue = me.record.data.optionalMaterials;
                 var itemMaterialValue = me.record.data.itemMaterial;
                 delete me.record.data.optionalMaterials;
                 delete me.record.data.itemMaterial;
                 me.form.loadRecord(me.record);
                 me.record.data.optionalMaterials = optionalMaterialsValue;
                 me.record.data.itemMaterial = itemMaterialValue;
                 if (!Ext.isEmpty(optionalMaterialsValue)) {
                     me.form.getComponent('optionalMaterials').setInitialValue(optionalMaterialsValue);
                 }
                 if (itemMaterialValue) {
                     me.form.getComponent('displayMaterial').setInitialValue(itemMaterialValue);
                 }
                 var range = me.form.getComponent('range');
                 if (range) {
                     range.setValue(me.record.get('range'));
                 }*/
            });
        }
    }
})
