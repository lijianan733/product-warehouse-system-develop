/**
 * @author xiu
 * @date 2025/8/26
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productviewconfig.view.navigationV3.view.DiySelector',
])
Ext.define('CGP.randomcardconfig.view.CreateBaseInfo', {
    extend: 'Ext.panel.Panel',
    alias: 'widget.base_info',
    title: i18n.getKey('基本信息'),
    layout: 'fit',
    controller: null,
    initComponent: function () {
        var me = this,
            controller = me.controller,
            id = JSGetQueryString('id'),
            bomId = JSGetQueryString('bomId'),
            index = JSGetQueryString('index'),
            productId = JSGetQueryString('productId'),
            materialId = JSGetQueryString('materialId'),
            designConfigId = JSGetQueryString('designConfigId'),
            attributeVersionId = JSGetQueryString('attributeVersionId'),
            originData = controller.originData,
            productConfigController = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.simplifybomnodemanage.controller.Controller'),
            nextNotDraftViewIds = controller.getNextNotDraftViewIds(bomId),
            originViewIdsAllMVT = controller.getViewIdsAllMVT(nextNotDraftViewIds),
            materialCraftMappingsData = originData?.materialCraftMappings || [],
            filter = [
                {
                    "name": "_id",
                    "type": "string",
                    'operator': 'exactMatch',
                    "value": id,
                },
            ],
            filterData = controller.getFilteredValues(filter, materialCraftMappingsData)[0],
            viewIdsAllMVT = controller.deduplicateByKey(originViewIdsAllMVT, '_id'),
            {
                uniqueArray,
            } = viewIdsAllMVT;

        me.tbar = [
            {
                xtype: 'button',
                text: i18n.getKey('save'),
                iconCls: 'icon_save',
                width: 120,
                handler: function (btn) {
                    var me = btn.ownerCt.ownerCt,
                        form = me.getComponent('form'),
                        data = me.getValue(),
                        result = me.getConvertDataFormat(data);

                    if (form.isValid()) {
                        controller.editMaterialCraftMappingsData(designConfigId, id, result, function (editData) {
                            var {description, sourceMaterialPath, targetMaterialPath} = editData,
                                createIndex = materialCraftMappingsData.length,
                                newIndex = index || createIndex, //左是编辑 右是创建
                                newId = controller.getMaterialCraftMappingsItemId(sourceMaterialPath, targetMaterialPath, newIndex);

                            setTimeout(item => {
                                JSOpen({
                                    id: 'randomcardconfig_edit',
                                    url: path + `partials/randomcardconfig/edit.html` +
                                        `?id=${newId}` +
                                        `&bomId=${bomId}` +
                                        `&productId=${productId}` +
                                        `&materialId=${materialId}` +
                                        `&designConfigId=${designConfigId}` +
                                        `&attributeVersionId=${attributeVersionId}`,
                                    title: i18n.getKey(`编辑_随机卡配置`),
                                    refresh: true
                                });
                            }, 2000)
                        })
                    }
                }
            },
            {
                xtype: 'button',
                text: i18n.getKey('refresh'),
                iconCls: 'icon_refresh',
                margin: '0 5 0 15',
                handler: function (btn) {
                    location.reload();
                }
            },
            {
                xtype: 'button',
                text: i18n.getKey('grid'),
                iconCls: 'icon_grid',
                handler: function (btn) {
                    var me = btn.ownerCt.ownerCt;

                    JSOpen({
                        id: 'defaultproductpicture_edit',
                        url: path + 'partials/randomcardconfig/main.html' +
                            '?bomId=' + bomId +
                            '&index=' + index +
                            '&productId=' + productId +
                            '&materialId=' + materialId +
                            `&designConfigId=${designConfigId}` +
                            '&attributeVersionId=' + attributeVersionId,
                        title: i18n.getKey('随机卡配置') + '(bomConfigId:' + bomId + ')',
                        refresh: true
                    });
                }
            },
        ]

        me.items = [
            {
                xtype: 'errorstrickform',
                itemId: 'form',
                isValidForItems: true,
                defaults: {
                    margin: '10 25 5 25',
                    width: 450,
                    allowBlank: false,
                },
                items: [
                    {
                        xtype: 'textfield',
                        hidden: true,
                        allowBlank: true,
                        name: '_id',
                        itemId: '_id',
                        fieldLabel: i18n.getKey('_id'),
                    },
                    {
                        xtype: 'numberfield',
                        hidden: true,
                        allowBlank: true,
                        name: 'priceConfigByAttrWithPartId',
                        itemId: 'priceConfigByAttrWithPartId',
                        /* getErrors: function () {
                             return '需创建价格配置';
                         },
                         isValid: function () {
                             var me = this,
                                 value = me.getValue();
 
                             return !!value;
                         },*/
                        fieldLabel: i18n.getKey('价格配置'),
                    },
                    {
                        xtype: 'combo',
                        fieldLabel: i18n.getKey('计价方式'),
                        hidden: true,  //与iframe中的计价方式通过iframe数据传递做联动
                        allowBlank: true,
                        name: 'priceType',
                        itemId: 'priceType',
                        valueField: 'value',
                        displayField: 'display',
                        editable: false,
                        value: 'UNIT',
                        store: Ext.create('Ext.data.Store', {
                            fields: ['value', 'display'],
                            data: [
                                {
                                    value: 'UNIT',
                                    display: '单价'
                                },
                                {
                                    value: 'TOTAL',
                                    display: '总价'
                                }
                            ]
                        }),
                    },
                    {
                        xtype: 'textarea',
                        allowBlank: true,
                        name: 'description',
                        itemId: 'description',
                        fieldLabel: i18n.getKey('描述'),
                    },
                    {
                        xtype: 'uxfieldcontainer',
                        name: 'sourceMaterialPath',
                        itemId: 'sourceMaterialPath',
                        layout: 'hbox',
                        width: 520,
                        defaults: {},
                        margin: '10 25 5 25',
                        labelAlign: 'left',
                        fieldLabel: i18n.getKey('源物料路径'),
                        getErrors: function () {
                            return '该配置必须完备';
                        },
                        isValid: function () {
                            var me = this;
                            me.Errors = {};
                            var valid = true;
                            if (me.disabled == false && me.allowBlank == false) {
                                for (var i = 0; i < me.items.items.length; i++) {
                                    var item = me.items.items[i];
                                    if (item.disabled) {
                                    } else {
                                        if (item?.isValid()) {
                                        } else {
                                            valid = false;
                                            me.Errors[item.getFieldLabel()] = item.getErrors();
                                        }
                                    }
                                }
                            }
                            return valid;
                        },
                        getValue: function () {
                            var me = this,
                                sbomPath = me.getComponent('sbomPath');

                            return sbomPath.getValue();
                        },
                        setValue: function (data) {
                            var me = this;
                            var form = me.ownerCt;
                            me.getComponent('sbomPath').setValue(data);
                        },
                        getName: function () {
                            var me = this;
                            return me.name;
                        },
                        items: [
                            {
                                xtype: 'textarea',
                                itemId: 'sbomPath',
                                id: 'sbomPath_1',
                                name: 'sbomPath',
                                tipInfo: '源物料路径的取值范围为Bom所绑定物料,规定了源定制面的选择范围,范围为该Bom下绑定的所有View中的所有对应所选物料路径的MVT(注:源为普通卡,目标为特殊卡)',
                                flex: 1,
                                readOnly: true,
                                materialName: null,//记录选择的物料名称
                                allowBlank: false,
                                fieldLabel: false,
                            },
                            {
                                xtype: 'button',
                                text: i18n.getKey('edit'),
                                isFormField: false,
                                width: 50,
                                isValid: function () {
                                    return true;
                                },
                                handler: function (btn) {
                                    var container = btn.ownerCt,
                                        materialPath = container.getComponent('sbomPath').getValue(),
                                        component = container.getComponent('sbomPath');

                                    productConfigController.getMaterialPath(materialId, materialPath, component);

                                }
                            }
                        ]
                    },
                    {
                        xtype: 'uxfieldcontainer',
                        name: 'targetMaterialPath',
                        itemId: 'targetMaterialPath',
                        layout: 'hbox',
                        width: 520,
                        defaults: {},
                        margin: '10 25 5 25',
                        labelAlign: 'left',
                        fieldLabel: i18n.getKey('目标物料路径'),
                        getErrors: function () {
                            return '该配置必须完备';
                        },
                        isValid: function () {
                            var me = this;
                            me.Errors = {};
                            var valid = true;
                            if (me.disabled == false && me.allowBlank == false) {
                                for (var i = 0; i < me.items.items.length; i++) {
                                    var item = me.items.items[i];
                                    if (item.disabled) {
                                    } else {
                                        if (item?.isValid()) {
                                        } else {
                                            valid = false;
                                            me.Errors[item.getFieldLabel()] = item.getErrors();
                                        }
                                    }
                                }
                            }
                            return valid;
                        },
                        getValue: function () {
                            var me = this,
                                sbomPath = me.getComponent('sbomPath');

                            return sbomPath.getValue();
                        },
                        setValue: function (data) {
                            var me = this;
                            var form = me.ownerCt;
                            me.getComponent('sbomPath').setValue(data);
                        },
                        getName: function () {
                            var me = this;
                            return me.name;
                        },
                        items: [
                            {
                                xtype: 'textarea',
                                itemId: 'sbomPath',
                                id: 'sbomPath_2',
                                name: 'sbomPath',
                                tipInfo: '目标物料路径的取值范围为Bom所绑定物料,规定了目标定制面的选择范围,范围为该Bom下绑定的所有View中的所有对应所选物料路径的MVT(注:源为普通卡,目标为特殊卡)',
                                flex: 1,
                                readOnly: true,
                                materialName: null,//记录选择的物料名称
                                allowBlank: false,
                                fieldLabel: false,
                            },
                            {
                                xtype: 'button',
                                text: i18n.getKey('edit'),
                                isFormField: false,
                                width: 50,
                                isValid: function () {
                                    return true;
                                },
                                handler: function (btn) {
                                    var container = btn.ownerCt,
                                        materialPath = container.getComponent('sbomPath').getValue(),
                                        component = container.getComponent('sbomPath');

                                    productConfigController.getMaterialPath(materialId, materialPath, component);
                                }
                            }
                        ]
                    },
                    // 接收保留photoLibAttributeConfigs数据
                    {
                        xtype: 'textfield',
                        name: 'photoLibAttributeConfigs',
                        itemId: 'photoLibAttributeConfigs',
                        hideTrigger: true,
                        hidden: true,
                        allowBlank: true,
                        originalData: [],
                        diySetValue: function (data) {
                            var me = this;
                            me.originalData = data;
                        },
                        diyGetValue: function () {
                            var me = this;
                            return me.originalData;
                        },
                        fieldLabel: i18n.getKey('photoLibAttributeConfigs'),
                    },
                    {
                        xtype: 'gridfieldwithcrudv2',
                        hideLabel: true,
                        allowBlank: false,
                        isFormField: false,
                        isValidForItems: true,
                        fieldLabel: i18n.getKey('定制面对应关系'),
                        name: 'rangeContentRuleMappings',
                        itemId: 'rangeContentRuleMappings',
                        width: 720,
                        maxHeight: 500,
                        minHeight: 200,
                        actionEditHidden: true,
                        winConfig: {
                            formConfig: {
                                width: 500,
                                defaults: {
                                    width: 450
                                },
                                items: [
                                    {
                                        xtype: 'textfield',
                                        name: '_id',
                                        itemId: '_id',
                                        allowBlank: false,
                                        fieldLabel: i18n.getKey('id')
                                    },
                                ]
                            },
                        },
                        getErrors: function () {
                            return '每项必须完备';
                        },
                        isValid: function () {
                            var me = this,
                                isValid = true,
                                textfields = me.query('textfield');

                            textfields.forEach(item => {
                                !item.isValid() && (isValid = item.isValid());
                            })

                            return isValid;
                        },
                        diySetValue: function (data) {
                            if (data?.length) {
                                var me = this,
                                    grid = me._grid,
                                    result = data.map(item => {
                                        item['id'] = JSGetUUID();
                                        return item;
                                    })

                                grid.store.proxy.data = result;
                                grid.store.load();
                            }
                        },
                        gridConfig: {
                            tbar: {
                                hiddenButtons: ['read', 'clear', 'delete', 'config', 'help', 'export', 'import'],
                            },
                            addHandler: function (btn) {
                                var grid = btn.ownerCt.ownerCt,
                                    uuid = JSGetUUID();

                                grid.store.proxy.data.push({
                                    id: uuid,
                                    clazz: 'com.qpp.cgp.domain.craft.rangeContentRuleMapping'
                                });

                                grid.store.load();
                            },
                            deleteHandler: function (view, colIndex, rowIndex, el, event, record, dom) {
                                var store = view.ownerCt.getStore(),
                                    id = record.get('id'),
                                    result = [];

                                store.proxy.data.forEach(item => {
                                    var itemId = item['id'];
                                    if (itemId !== id) {
                                        result.push(item);
                                    }
                                })
                                store.proxy.data = result;
                                store.load();
                            },
                            store: Ext.create('Ext.data.Store', {
                                fields: [
                                    'id',
                                    'clazz',
                                    'sourceCode',
                                    'targetCode',
                                ],
                                data: []
                            }),
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    tdCls: 'vertical-middle',
                                    align: 'center',
                                    width: 45
                                },
                                {
                                    xtype: 'componentcolumn',
                                    text: i18n.getKey('源定制面代码'),
                                    dataIndex: 'sourceCode',
                                    tdCls: 'vertical-middle',
                                    align: 'center',
                                    flex: 1,
                                    renderer: function (value, metaData, record, row, col, store, view) {
                                        var grid = view.ownerCt,
                                            rangeContentRuleMappings = grid.ownerCt,
                                            form = rangeContentRuleMappings.ownerCt,
                                            dataIndex = metaData.column.dataIndex,
                                            sourceMaterialPathComp = form.getComponent('sourceMaterialPath');

                                        record.store.proxy.data[record.index][dataIndex] = value;

                                        return {
                                            xtype: 'uxfieldcontainer',
                                            defaults: {},
                                            margin: 0,
                                            layout: 'hbox',
                                            items: [
                                                {
                                                    xtype: 'textfield',
                                                    value: value,
                                                    readOnly: true,
                                                    addCls: Ext.emptyFn,
                                                    allowBlank: false,
                                                    itemId: 'textfield',
                                                    listeners: {
                                                        change: function (field, newValue, oldValue) {
                                                            record.store.proxy.data[record.index][dataIndex] = newValue;
                                                            record.store.load();
                                                        }
                                                    }
                                                },
                                                {
                                                    xtype: 'button',
                                                    itemId: 'btn',
                                                    margin: '2 0 0 2',
                                                    text: i18n.getKey('选择'),
                                                    handler: function (btn) {
                                                        var sourceMaterialPath = sourceMaterialPathComp.getValue(),
                                                            store = Ext.create('Ext.data.Store', {
                                                                fields: ['_id', 'name', 'materialPath', 'code', 'materialViewType', 'clazz'],
                                                                proxy: {
                                                                    type: 'pagingmemory',
                                                                    reader: {
                                                                        idProperty: '_id',//id设置为主键
                                                                    }
                                                                },
                                                                pageSize: 10000,
                                                                data: uniqueArray,
                                                            }),
                                                            container = btn.ownerCt,
                                                            textfield = container.getComponent('textfield');

                                                        controller.createSelectedMVTGridWindow(store, sourceMaterialPath, function (selected) {
                                                            if (selected?.length) {
                                                                var record = selected[0],
                                                                    code = record.get('code');

                                                                textfield.setValue(code);
                                                            }
                                                        });
                                                    }
                                                },
                                            ]
                                        }
                                    }
                                },
                                {
                                    xtype: 'componentcolumn',
                                    text: i18n.getKey('目标定制面代码'),
                                    dataIndex: 'targetCode',
                                    tdCls: 'vertical-middle',
                                    align: 'center',
                                    flex: 1,
                                    renderer: function (value, metaData, record, row, col, store, view) {
                                        var grid = view.ownerCt,
                                            rangeContentRuleMappings = grid.ownerCt,
                                            form = rangeContentRuleMappings.ownerCt,
                                            dataIndex = metaData.column.dataIndex,
                                            targetMaterialPathComp = form.getComponent('targetMaterialPath');

                                        record.store.proxy.data[record.index][dataIndex] = value;

                                        return {
                                            xtype: 'uxfieldcontainer',
                                            defaults: {},
                                            margin: 0,
                                            layout: 'hbox',
                                            items: [
                                                {
                                                    xtype: 'textfield',
                                                    value: value,
                                                    addCls: Ext.emptyFn,
                                                    itemId: 'textfield',
                                                    allowBlank: false,
                                                    readOnly: true,
                                                    listeners: {
                                                        change: function (field, newValue, oldValue) {
                                                            record.store.proxy.data[record.index][dataIndex] = newValue;
                                                            record.store.load();
                                                        }
                                                    }
                                                },
                                                {
                                                    xtype: 'button',
                                                    itemId: 'btn',
                                                    margin: '2 0 0 2',
                                                    text: i18n.getKey('选择'),
                                                    handler: function (btn) {
                                                        var targetMaterialPath = targetMaterialPathComp.getValue(),
                                                            store = Ext.create('Ext.data.Store', {
                                                                fields: ['_id', 'name', 'materialPath', 'code', 'materialViewType', 'clazz'],
                                                                proxy: {
                                                                    type: 'pagingmemory',
                                                                    reader: {
                                                                        idProperty: '_id',//id设置为主键
                                                                    }
                                                                },
                                                                pageSize: 10000,
                                                                data: uniqueArray,
                                                            }),
                                                            container = btn.ownerCt,
                                                            textfield = container.getComponent('textfield');

                                                        controller.createSelectedMVTGridWindow(store, targetMaterialPath, function (selected) {
                                                            if (selected?.length) {
                                                                var record = selected[0],
                                                                    code = record.get('code');

                                                                textfield.setValue(code);
                                                            }
                                                        });
                                                    }
                                                },
                                            ]
                                        }
                                    }
                                },
                            ],
                        },
                    },
                ]
            }
        ];
        me.callParent();
        me.on('afterrender', function (comp) {
            var form = comp.getComponent('form'),
                priceType = form.getComponent('priceType'),
                priceConfigByAttrWithPartId = form.getComponent('priceConfigByAttrWithPartId');

            controller.getIframeInfoFn('事件请求超时,请重试!', function (e, loadTime) {
                let data = e.data;
                typeof data === 'string' && (data = JSON.parse(data));
                clearTimeout(loadTime);
                if (data?.priceType) {
                    priceType.setValue(data.priceType);
                    priceConfigByAttrWithPartId.setValue(+data.priceConfigByAttrWithPartId);
                }
            }, false)

            me.setValue(me.setConvertDataFormat(filterData));
        })
    },
    getConvertDataFormat: function (data) {
        var {priceType, priceConfigByAttrWithPartId} = data;

        delete data['priceType'];
        delete data['priceConfigByAttrWithPartId'];
        data['craftPriceConfig'] = {
            // "_id": 0,
            "clazz": "com.qpp.cgp.domain.craft.config.CraftPriceConfig",
            "priceConfigByAttrWithPartId": priceConfigByAttrWithPartId,
            "priceType": priceType
        }

        return data;
    },
    setConvertDataFormat: function (data) {
        if (data) {
            var {craftPriceConfig} = data;

            data['priceType'] = craftPriceConfig?.priceType;
            data['priceConfigByAttrWithPartId'] = craftPriceConfig?.priceConfigByAttrWithPartId;

            return data;
        }
    },
    getValue: function () {
        var me = this,
            result = {},
            form = me.getComponent('form'),
            items = form.items.items;

        items.forEach(item => {
            var {name} = item;
            result[name] = item.diySetValue ? item.diyGetValue() : item.getValue();
        })

        return result;
    },
    setValue: function (data) {
        var me = this,
            form = me.getComponent('form');
        form.setValue(data);
    }
})