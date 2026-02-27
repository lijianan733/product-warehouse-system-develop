Ext.Loader.syncRequire([
    'CGP.product.view.managerskuattribute.model.SkuAttributeGridModel',
])
Ext.define('CGP.product.view.productattributemapping.view.ProductAttributeMappingPanel', {
    extend: 'Ext.panel.Panel',
    alias: 'widget.product_attribute_mapping',
    layout: 'fit',
    initComponent: function () {
        var me = this,
            isSku = true,
            controller = Ext.create('CGP.product.view.productattributemapping.controller.Controller'),
            defaults = Ext.create('CGP.product.view.productattributemapping.defaults.Defaults'),
            {config} = defaults,
            {attributeConversionScopeData, attributeConversions} = config,
            productId = JSGetQueryString('productId'),
            attributeVersionId = JSGetQueryString('attributeVersionId'),
            mappingData = controller.getAttributeMappingData(attributeVersionId),
            {id, data} = mappingData,
            targetVersionStore = Ext.create('CGP.productattributeversion.store.ProductAttributeVersionStore')

        me.tbar = [
            {
                xtype: 'button',
                text: i18n.getKey('save'),
                iconCls: 'icon_save',
                handler: function (btn) {
                    var me = btn.ownerCt.ownerCt,
                        form = me.get
                    Component('form'),
                        result = me.getValue()

                    if (form.isValid()) {
                        console.log(result);
                        // controller.editAttributeMappingData(id, result);
                    }
                }
            },
            {
                xtype: 'button',
                text: i18n.getKey('refresh'),
                iconCls: 'icon_refresh',
                handler: function (btn) {
                    location.reload();
                }
            }
        ];

        me.items = [
            {
                xtype: 'errorstrickform',
                itemId: 'form',
                defaults: {
                    margin: '10 25 20 25',
                    width: 350,
                    allowBlank: false,
                    labelWidth: 120,
                },
                diySetValue: function (data) {
                    var me = this,
                        items = me.items.items;
                    items.forEach(item => {
                        var {name} = item;
                        item.diySetValue ? item.diySetValue(data[name]) : item.setValue(data[name])
                    })
                },
                items: [
                    {
                        xtype: 'hiddenfield',
                        name: 'sourceVersion',
                        itemId: 'sourceVersion',
                        value: attributeVersionId
                    },
                    {
                        xtype: 'gridcombo',
                        name: 'targetVersion',
                        itemId: 'targetVersion',
                        editable: false,
                        allowBlank: false,
                        multiSelect: false,
                        matchFieldWidth: false,
                        fieldLabel: i18n.getKey('目标属性版本'),
                        displayField: '_id',
                        valueField: '_id',
                        store: targetVersionStore,
                        filterCfg: {
                            layout: {
                                type: 'column'
                            },
                            defaults: {
                                margin: '5 0 5 0',
                                isLike: false,
                            },
                            items: [
                                {
                                    name: '_id',
                                    xtype: 'numberfield',
                                    isLike: false,
                                    hideTrigger: true,
                                    fieldLabel: i18n.getKey('id'),
                                    itemId: 'id'
                                },
                                { //'DRAFT', 'TEST', 'RELEASE'
                                    xtype: 'combo',
                                    name: 'status',
                                    itemId: 'status',
                                    fieldLabel: i18n.getKey('status'),
                                    valueField: 'value',
                                    displayField: 'display',
                                    editable: false,
                                    store: {
                                        fields: ['value', 'display'],
                                        data: [
                                            {
                                                value: 'DRAFT',
                                                display: '草稿'
                                            },
                                            {
                                                value: 'TEST',
                                                display: '测试'
                                            },
                                            {
                                                value: 'RELEASE',
                                                display: '上线'
                                            }
                                        ],
                                    }
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'remark',
                                    itemId: 'remark',
                                    fieldLabel: i18n.getKey('remark'),
                                },
                                {
                                    xtype: 'textfield',
                                    name: 'product._id',
                                    isLike: false,
                                    isNumber: true,
                                    fieldLabel: i18n.getKey('productId'),
                                    itemId: 'productId',
                                    value: JSGetQueryString('productId')
                                },
                            ]
                        },
                        autoScroll: true,
                        diyGetValue: function () {
                            var me = this;

                            return me.getDisplayValue();
                        },
                        diySetValue: function (data) {
                            if (data) {
                                var me = this;
                                me.setInitialKeyValues('_id', [+data]);
                            }
                        },
                        gridCfg: {
                            store: targetVersionStore,
                            height: 400,
                            width: 1100,
                            autoScroll: true,
                            columnDefaults: {
                                align: 'center'
                            },
                            columns: [
                                {
                                    text: i18n.getKey('id'),
                                    width: 100,
                                    dataIndex: '_id',
                                    isLike: false,
                                    sortable: true
                                },
                                {
                                    text: i18n.getKey('status'),
                                    dataIndex: 'status',
                                    width: 100,
                                    renderer: function (value, metadata, record) {
                                        //'DRAFT', 'TEST', 'RELEASE'
                                        if (value === 'DRAFT') {
                                            return '<font color="orange" style="font-weight: bold">草稿</font>';
                                        } else if (value === 'TEST') {
                                            return '<font color="red" style="font-weight: bold">测试</font>';
                                        } else if (value === 'RELEASE') {
                                            return '<font color="green" style="font-weight: bold">上线</font>';
                                        }
                                    }
                                },
                                {
                                    text: i18n.getKey('version'),
                                    dataIndex: 'version',
                                    width: 100,
                                },
                                {
                                    xtype: 'booleancolumn',
                                    width: 250,
                                    dataIndex: 'attributeRelationDesignMethod',
                                    text: i18n.getKey('builder是否重算designMethod'),
                                },
                                {
                                    xtype: 'arraycolumn',
                                    text: i18n.getKey('关联的Bom配置Id'),
                                    dataIndex: 'bomCompatibilityIds',
                                    flex: 1,
                                    sortable: false,
                                    lineNumber: 5,
                                    itemId: 'bomCompatibilityIds'
                                },
                            ],
                            bbar: {
                                xtype: 'pagingtoolbar',
                                store: targetVersionStore,
                                displayInfo: true, // 是否 ? 示， 分 ? 信息
                                displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                emptyMsg: i18n.getKey('noData')
                            }
                        },
                        listeners: {
                            afterrender: function (comp) {
                                // comp.setInitialKeyValues('_id', [53103394]);
                            },
                            change: function (combo, newValue, oldValue) {
                                var form = combo.ownerCt,
                                    attributeConversionScope = form.getComponent('attributeConversionScope');

                                if (oldValue) {
                                    Ext.Msg.confirm('提示', '切换目标属性将导致所配置的属性映射出错! 是否清空所有配置?', function (selector) {
                                        if (selector === 'yes') {
                                            attributeConversionScope.clearGridStore();
                                        }
                                    })
                                }

                                attributeConversionScope.setBtnCreateDisabled(!newValue);
                            }
                        }
                    },
                    {
                        xtype: 'gridfieldwithcrudv2',
                        hideLabel: true,
                        allowBlank: false,
                        isValidForItems: true,
                        itemId: 'attributeConversionScope',
                        name: 'attributeConversionScope',
                        width: 1220,
                        maxHeight: 400,
                        fieldLabel: i18n.getKey('属性映射范围'),
                        tipInfo: '在新建属性的过程中会有许多冗余属性,在规定有效属性的范围在后续计重等场景中也会使用到!',
                        actionEditHidden: true,
                        diySetValue: function (data) {
                            if (data?.length) {
                                setTimeout(item => {
                                    var me = this,
                                        grid = me._grid,
                                        form = me.ownerCt,
                                        targetVersion = form.getComponent('targetVersion'),
                                        selectAttributeVersionId = targetVersion.getDisplayValue(),
                                        selectAttributeVersionData = targetVersion.getValue()[selectAttributeVersionId],
                                        selectProductId = selectAttributeVersionData?.product?.id,
                                        store = grid.store,
                                        attributesData = controller.getSkuAttributes(selectProductId, selectAttributeVersionId, null, null, true),
                                        result = data.map(item => {
                                            var params = [{
                                                name: 'code',
                                                type: 'string',
                                                operator: "exactMatch",
                                                value: item
                                            }]
                                            return controller.getFilteredValues(params, attributesData)[0]
                                        })

                                    store.proxy.data = result;
                                    store.load();
                                }, 1000)
                            }
                        },
                        diyGetValue: function () {
                            var me = this,
                                grid = me._grid,
                                data = grid.store.proxy.data,
                                result = data.map(item => {
                                    return item['code'];
                                })

                            return result;
                        },
                        clearGridStore: function () {
                            var me = this,
                                grid = me._grid;

                            grid.store.proxy.data = [];
                            grid.store.load();
                        },
                        setBtnCreateDisabled: function (disabled) {
                            var me = this,
                                grid = me._grid,
                                tools = grid.getDockedItems('toolbar[dock="top"]')[0],
                                btnCreate = tools.getComponent('btnCreate');

                            btnCreate.setDisabled(disabled);
                        },
                        gridConfig: {
                            tbar: {
                                hiddenButtons: ['read', 'clear', 'config', 'help', 'export', 'import'],
                                btnCreate: {
                                    disabled: true,
                                    handler: function (btn) {
                                        var grid = btn.ownerCt.ownerCt,
                                            gridStore = grid.store,
                                            gridStoreData = gridStore.proxy.data,
                                            attributeConversionScope = grid.ownerCt,
                                            form = attributeConversionScope.ownerCt,
                                            targetVersion = form.getComponent('targetVersion'),
                                            selectAttributeVersionId = targetVersion.getDisplayValue(),
                                            selectAttributeVersionData = targetVersion.getValue()[selectAttributeVersionId],
                                            selectProductId = selectAttributeVersionData?.product?.id,
                                            newAttributesData = controller.getSkuAttributes(selectProductId, selectAttributeVersionId, gridStoreData, 'id', true),
                                            store = Ext.create('Ext.data.Store', {
                                                model: 'CGP.product.view.managerskuattribute.model.SkuAttributeGridModel',
                                                pageSize: 1000,
                                                proxy: {
                                                    type: 'pagingmemory'
                                                },
                                                data: newAttributesData
                                            })

                                        controller.createAttributeMappingScopeGridWindow(store, function (data) {
                                            data.forEach(item => {
                                                grid.store.proxy.data.push(item.data)
                                            });
                                            grid.store.load();
                                        })
                                    }
                                },
                                btnDelete: {
                                    handler: function (btn) {
                                        var grid = btn.ownerCt.ownerCt,
                                            store = grid.store,
                                            gridStoreData = store.proxy.data,
                                            selected = grid.getSelectionModel().getSelection(),
                                            selectIds = selected.map(item => item.get('id'));

                                        if (selectIds?.length) {
                                            Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('是否删除选中数据!'), function (selector) {
                                                if (selector === 'yes') {
                                                    store.proxy.data = gridStoreData.filter(item => {
                                                        var itemId = item['id'];

                                                        return !selectIds.includes(itemId);
                                                    })
                                                    store.load();
                                                }
                                            })
                                        } else {
                                            Ext.Msg.alert('提示', '请选择需删除数据!');
                                        }
                                    }
                                }
                            },
                            selType: 'checkboxmodel',
                            store: Ext.create('Ext.data.Store', {
                                model: 'CGP.product.view.managerskuattribute.model.SkuAttributeGridModel',
                                pageSize: 1000,
                                proxy: {
                                    type: 'pagingmemory'
                                },
                                data: []
                            }),
                            columns: [
                                {
                                    dataIndex: 'id',
                                    tdCls: 'vertical-middle',
                                    width: 120,
                                    text: i18n.getKey('id')
                                },
                                {
                                    dataIndex: 'code',
                                    width: 200,
                                    text: i18n.getKey('skuCode'),
                                    renderer: function (value, metadata) {
                                        metadata.tdAttr = 'data-qtip="' + value + '"';
                                        return value;
                                    }
                                },
                                {
                                    text: i18n.getKey('displayName'),
                                    dataIndex: 'displayName',
                                    itemId: 'displayName',
                                    tdCls: 'vertical-middle',
                                    width: 200,
                                    renderer: function (value, metadata) {
                                        metadata.tdAttr = 'data-qtip="' + value + '"';
                                        return value;
                                    }
                                },
                                {
                                    dataIndex: 'selectType',
                                    tdCls: 'vertical-middle',
                                    text: i18n.getKey('selectType'),
                                    renderer: function (value, metadata, record) {
                                        if (isSku) {
                                            var selectType = record.get('attribute').selectType;
                                            metadata.style = `color:${selectType == 'NON' ? 'green' : 'orange'};`;
                                            var str = '';
                                            if (selectType == 'NON') {
                                                str = '输入型';
                                            } else if (selectType == 'MULTI') {
                                                str = '多选型';
                                            } else {
                                                str = '单选型';
                                            }
                                            return str;
                                        } else {
                                            return value;
                                        }
                                    }
                                },
                                {
                                    text: i18n.getKey('options'),
                                    dataIndex: 'options',
                                    tdCls: 'vertical-middle',
                                    itemId: 'options',
                                    minWidth: 300,
                                    flex: 1,
                                    renderer: function (value, metadata, record) {
                                        //优先拿Sku属性规定的选项列表，没有配置再拿属性的选项列表
                                        value = record.get('attributeOptions') || record.get('attribute').options;
                                        var v = [];
                                        for (var i = 0; i < value.length; i++) {
                                            var data = value[i];
                                            if ((i + 1) % 3 == 0) {
                                                v.push(data.name + '<br>');
                                            } else {
                                                v.push(data.name);
                                            }
                                        }
                                        if (record.get('attribute').inputType == 'Color') {//颜色类型
                                            var color = [];
                                            for (var i = 0; i < v.length; i++) {
                                                var c = v[i];
                                                color.push(c.split(':')[0] + '<a class=colorpick style="background-color:' + c.split(':')[0] + '"></a>');
                                            }
                                            v = color;
                                        }
                                        v = v.join(',');
                                        return v;
                                    }
                                },
                            ],
                        },
                        listeners: {
                            afterrender: function (comp) {
                                // comp.diySetValue(attributeConversionScopeData);
                            },
                        }
                    },
                    {
                        xtype: 'gridfieldwithcrudv2',
                        hideLabel: true,
                        allowBlank: false,
                        isValidForItems: true,
                        itemId: 'attributeConversions',
                        name: 'attributeConversions',
                        width: 1200,
                        maxHeight: 400,
                        fieldLabel: i18n.getKey('属性映射'),
                        diySetValue: function (data) {
                            if (data) {
                                var me = this,
                                    grid = me._grid;

                                grid.store.proxy.data = data.map(item => {
                                    return Ext.Object.merge(item, {
                                        id: JSGetUUID(),
                                    })
                                });

                                grid.store.load();
                            }
                        },
                        clearGridStore: function () {
                            var me = this,
                                grid = me._grid;

                            grid.store.proxy.data = [];
                            grid.store.load();
                        },
                        setBtnCreateDisabled: function (disabled) {
                            var me = this,
                                grid = me._grid,
                                tools = grid.getDockedItems('toolbar[dock="top"]')[0],
                                btnCreate = tools.getComponent('btnCreate');

                            btnCreate.setDisabled(disabled);
                        },
                        gridConfig: {
                            tbar: {
                                hiddenButtons: ['read', 'clear', 'config', 'help', 'export', 'import'],
                                btnCreate: {
                                    // disabled: true,
                                    handler: function (btn) {
                                        var grid = btn.ownerCt.ownerCt,
                                            gridStore = grid.store,
                                            gridStoreData = gridStore.proxy.data,
                                            attributeConversions = grid.ownerCt,
                                            form = attributeConversions.ownerCt,
                                            attributeConversionScope = form.getComponent('attributeConversionScope'),
                                            attributeConversionScopeStore = attributeConversionScope._grid.store,
                                            targetVersion = form.getComponent('targetVersion'),
                                            selectAttributeVersionId = targetVersion.getDisplayValue(),
                                            selectAttributeVersionData = targetVersion.getValue()[selectAttributeVersionId],
                                            selectProductId = selectAttributeVersionData?.product?.id,
                                            newAttributesData = controller.getSkuAttributes(productId, attributeVersionId, null, null, true),
                                            store = Ext.create('Ext.data.Store', {
                                                model: 'CGP.product.view.managerskuattribute.model.SkuAttributeGridModel',
                                                pageSize: 1000,
                                                proxy: {
                                                    type: 'pagingmemory'
                                                },
                                                groupField: 'isSku',
                                                data: newAttributesData
                                            })

                                        controller.createAttributeMappingFormWindow(null, store, attributeConversionScopeStore, function (data) {
                                            gridStoreData.push(data);
                                            gridStore.load();
                                        });
                                    }
                                },
                                btnDelete: {
                                    handler: function (btn) {
                                        var grid = btn.ownerCt.ownerCt,
                                            store = grid.store,
                                            gridStoreData = store.proxy.data,
                                            selected = grid.getSelectionModel().getSelection(),
                                            selectIds = selected.map(item => item.get('id'));

                                        if (selectIds?.length) {
                                            Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('是否删除选中数据!'), function (selector) {
                                                if (selector === 'yes') {
                                                    store.proxy.data = gridStoreData.filter(item => {
                                                        var itemId = item['id'];

                                                        return !selectIds.includes(itemId);
                                                    })
                                                    store.load();
                                                }
                                            })
                                        } else {
                                            Ext.Msg.alert('提示', '请选择需删除数据!');
                                        }
                                    }
                                }
                            },
                            selType: 'checkboxmodel',
                            store: Ext.create('Ext.data.Store', {
                                fields: [
                                    {
                                        name: 'id',
                                        type: 'string',
                                    },
                                    {
                                        name: 'clazz',
                                        type: 'string',
                                    },
                                    {
                                        name: 'sourceConfigurableSkuAttributeCode',
                                        type: 'string',
                                    },
                                    {
                                        name: 'targetConfigurableSkuAttributeCode',
                                        type: 'string',
                                    },
                                    {
                                        name: 'valueMappingTable',
                                        type: 'array',
                                    },
                                    {
                                        name: 'valueConvertExpression',
                                        type: 'object',
                                    }
                                ],
                                pageSize: 1000,
                                proxy: {
                                    type: 'pagingmemory'
                                },
                                data: []
                            }),
                            columnDefaults: {
                                align: 'center',
                                tdCls: 'vertical-middle',
                            },
                            editHandler: function (view, rowIndex, colIndex, icon, event, record) {
                                var grid = view.ownerCt,
                                    gridStore = grid.store,
                                    gridStoreData = gridStore.proxy.data,
                                    attributeConversions = grid.ownerCt,
                                    form = attributeConversions.ownerCt,
                                    attributeConversionScope = form.getComponent('attributeConversionScope'),
                                    attributeConversionScopeStore = attributeConversionScope._grid.store,
                                    targetVersion = form.getComponent('targetVersion'),
                                    selectAttributeVersionId = targetVersion.getDisplayValue(),
                                    selectAttributeVersionData = targetVersion.getValue()[selectAttributeVersionId],
                                    selectProductId = selectAttributeVersionData?.product?.id,
                                    newAttributesData = controller.getSkuAttributes(productId, attributeVersionId, null, null, true),
                                    store = Ext.create('Ext.data.Store', {
                                        model: 'CGP.product.view.managerskuattribute.model.SkuAttributeGridModel',
                                        pageSize: 1000,
                                        proxy: {
                                            type: 'pagingmemory'
                                        },
                                        groupField: 'isSku',
                                        data: newAttributesData
                                    })

                                controller.createAttributeMappingFormWindow(record.data, store, attributeConversionScopeStore, function (data) {
                                    gridStoreData.push(data);
                                    gridStore.load();
                                });
                            },
                            columns: [
                                /*{
                                    dataIndex: 'id',
                                    tdCls: 'vertical-middle',
                                    width: 150,
                                    text: i18n.getKey('id')
                                },*/
                                {
                                    text: i18n.getKey('源产品属性'),
                                    dataIndex: 'sourceConfigurableSkuAttributeCode',
                                    width: 250,
                                },
                                {
                                    text: i18n.getKey('目标产品属性'),
                                    dataIndex: 'targetConfigurableSkuAttributeCode',
                                    width: 250,
                                    renderer: function (value, metadata) {
                                        metadata.tdAttr = 'data-qtip="' + value + '"';
                                        return value;
                                    }
                                },
                                {
                                    text: i18n.getKey('映射策略'),
                                    dataIndex: 'clazz',
                                    width: 150,
                                    renderer: function (value, metadata, record) {
                                        metadata.tdAttr = 'data-qtip="' + value + '"';
                                        var valueConvertExpression = record.get('valueConvertExpression'),
                                            clazzGather = {
                                                'com.qpp.cgp.domain.product.compatible.OneToOneConvertConfig': function () {
                                                    var result = '直接映射';
                                                    if (valueConvertExpression) {
                                                        result = '条件映射';
                                                    }
                                                    return result
                                                },
                                                'com.qpp.cgp.domain.product.compatible.MultiToMultiConvertConfig': function () {

                                                },
                                            }

                                        return clazzGather[value]();
                                    }
                                },
                                {
                                    xtype: 'atagcolumn',
                                    text: i18n.getKey('条件'),
                                    dataIndex: 'id',
                                    minWidth: 300,
                                    flex: 1,
                                    getDisplayName: function (value, metadata, record) {
                                        var valueMappingTableValue = '',
                                            valueMappingTable = record.get('valueMappingTable'),
                                            valueConvertExpression = record.get('valueConvertExpression');

                                        if (valueMappingTable?.length) {
                                            var newValueMappingTable = valueMappingTable.map(item => {
                                                var {sourceValue, targetValue} = item,
                                                    sourceTag = JSCreateFont('green', false, '(源)'),
                                                    targetTag = JSCreateFont('blue', false, '(目标)');
                                                return ` ${sourceValue} ${sourceTag} = ${targetValue} ${targetTag} `
                                            })
                                            valueMappingTableValue = newValueMappingTable.join('<br>');

                                            metadata.tdAttr = 'data-qtip="' + valueMappingTableValue + '"';
                                        }

                                        return valueConvertExpression ? JSCreateHyperLink() : JSAutoWordWrapStr(valueMappingTableValue);
                                    },
                                    clickHandler: function (value, metadata, record) {
                                        var valueConvertExpression = record.get('valueConvertExpression');
                                        controller.createCheckExpressionWindow({
                                            valueConvertExpression: valueConvertExpression
                                        });
                                    }
                                },
                            ],
                        },
                        listeners: {
                            afterrender: function (comp) {
                                // comp.diySetValue(attributeConversions);
                            },
                        }
                    },
                ]
            }
        ];

        me.callParent();

        me.on('afterrender', item => {
            me.setValue(data);
        })
    },
    getValue: function () {
        var me = this,
            form = me.getComponent('form');
        return form.getValue();
    },
    setValue: function (data) {
        var me = this,
            form = me.getComponent('form');
        
        form.diySetValue(data);
    }
})