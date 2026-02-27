/**
 * @author xiu
 * @date 2025/8/26
 */
Ext.define('CGP.randomcardconfig.view.CreateGridPage', {
    extend: 'Ext.ux.ui.GridPage',
    alias: 'widget.createGridPage',
    store: null,
    block: 'randomcardconfig',
    editPage: 'edit.html',
    i18nblock: i18n.getKey('randomcardconfig'),
    initComponent: function () {
        var me = this,
            bomId = JSGetQueryString('bomId'),
            productId = JSGetQueryString('productId'),
            materialId = JSGetQueryString('materialId'),
            designConfigId = JSGetQueryString('designConfigId'),
            attributeVersionId = JSGetQueryString('attributeVersionId'),
            controller = Ext.create('CGP.randomcardconfig.controller.Controller'),
            designMethodConfigData = controller.getDesignMethodConfigDataV2(designConfigId),
            materialCraftMappingsData = designMethodConfigData?.materialCraftMappings || [],
            storeData = Ext.clone(materialCraftMappingsData),
            store = Ext.create('CGP.randomcardconfig.store.RandomcardconfigStore', {
                data: materialCraftMappingsData
            })

        me.config = {
            block: me.block,
            tbarCfg: {
                hiddenButtons: ['config', 'help', 'export', 'import'],
                btnCreate: {
                    handler: function () {
                        JSOpen({
                            id: 'randomcardconfig_edit',
                            url: path + `partials/randomcardconfig/edit.html` +
                                `?bomId=${bomId}` +
                                `&productId=${productId}` +
                                `&materialId=${materialId}` +
                                `&designConfigId=${designConfigId}` +
                                `&attributeVersionId=${attributeVersionId}`,
                            title: i18n.getKey('创建_随机卡配置'),
                            refresh: true
                        });
                    }
                },
                btnDelete: {
                    handler: function (btn) {
                        var queryGrid = btn.ownerCt.ownerCt.ownerCt,
                            grid = queryGrid.grid,
                            ids = grid.selectedRecords.keys,
                            store = grid.store,
                            storeData = store.proxy.data,
                            result = [];


                        if (ids.length > 0) {
                            Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (selector) {
                                if (selector === 'yes') {

                                    // 将删除Id之外的项分组
                                    storeData.forEach(item => {
                                        if (!ids.includes(item['_id'])) {
                                            result.push(item)
                                        }
                                    })

                                    store.proxy.data = result;
                                    store.load();

                                    controller.deleteMaterialCraftMappingsData(designConfigId, ids, function () {

                                    })
                                }
                            })
                        }

                    }
                },
            },
            gridCfg: {
                pagingBar: false,
                store: store,
                deleteActionHandler: function (gridview, rowIndex, colIndex, view, event, record, dom) {
                    var id = record.getId();
                    Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (selector) {
                        var store = gridview.store;

                        if (selector === 'yes') {
                            controller.deleteMaterialCraftMappingsData(designConfigId, [id], function () {
                                Ext.Msg.alert('提示', '删除成功!')
                                store.proxy.data.splice(rowIndex, 1);
                                store.load();
                            })
                        }
                    })
                },
                editActionHandler: function (grid, rowIndex, colIndex) {
                    var m = grid.getStore().getAt(rowIndex),
                        id = m.get(m.idProperty),
                        index = m.get('index');

                    JSOpen({
                        id: 'randomcardconfig_edit',
                        url: path + `partials/randomcardconfig/edit.html` +
                            `?id=${id}` +
                            `&bomId=${bomId}` +
                            `&index=${index}` +
                            `&productId=${productId}` +
                            `&materialId=${materialId}` +
                            `&designConfigId=${designConfigId}` +
                            `&attributeVersionId=${attributeVersionId}`,
                        title: i18n.getKey(`编辑_随机卡配置`),
                        refresh: true
                    });
                },
                columns: [
                    /*{
                        text: i18n.getKey('id'),
                        width: 120,
                        dataIndex: '_id',
                        sortable: true
                    },*/
                    {
                        text: i18n.getKey('描述'),
                        width: 240,
                        dataIndex: 'description',
                        sortable: true
                    },
                    {
                        text: i18n.getKey('源物料路径'),
                        width: 300,
                        dataIndex: 'sourceMaterialPath',
                        sortable: true,
                        renderer: function (value, metadata, record) {
                            metadata.tdAttr = 'data-qtip ="' + value + '"';
                            return value
                        }
                    },
                    {
                        text: i18n.getKey('目标物料路径'),
                        flex: 1,
                        dataIndex: 'targetMaterialPath',
                        sortable: true,
                        renderer: function (value, metadata, record) {
                            metadata.tdAttr = 'data-qtip ="' + value + '"';
                            return value
                        }
                    },
                    {
                        text: i18n.getKey('价格配置计价方式'),
                        flex: 1,
                        dataIndex: 'craftPriceConfig',
                        sortable: true,
                        renderer: function (value, metadata, record) {
                            if (value) {
                                var {priceType} = value,
                                    valueGather = {
                                        UNIT: '单价',
                                        TOTAL: '总价',
                                    },
                                    displayValue = valueGather[priceType];
                                
                                metadata.tdAttr = 'data-qtip ="' + displayValue + '"';
                                return displayValue
                            }

                        }
                    },
                ],
                bbar: {
                    xtype: 'pagingtoolbar',
                    store: store, // same store GridPanel is using
                    dock: 'bottom',
                    displayInfo: true,
                    height: 40,
                    inputItemWidth: 45,
                    width: 500,
                    doRefresh: function () {
                        location.reload()
                    },
                }
            },
            filterCfg: {
                searchActionHandler: function (btn) { //重写本地查询
                    var me = this,
                        form = me.ownerCt.ownerCt,
                        searchcontainer = form.ownerCt,
                        store = searchcontainer.grid.store,
                        filterData = form.getQuery()

                    if (filterData.length) {
                        store.proxy.data = controller.getFilteredValues(filterData, storeData);
                    } else {
                        store.proxy.data = storeData;
                    }
                    store.load();
                },
                defaults: {
                    labelWidth: 90,
                },
                items: [
                    /* {
                         xtype: 'numberfield',
                         name: '_id',
                         itemId: '_id',
                         hideTrigger: true,
                         isLike: false,
                         fieldLabel: i18n.getKey('id'),
                     },*/
                    {
                        xtype: 'textfield',
                        name: 'description',
                        itemId: 'description',
                        isLike: true,
                        editable: false,
                        fieldLabel: i18n.getKey('描述'),
                    },
                    {
                        xtype: 'textfield',
                        name: 'sourceMaterialPath',
                        itemId: 'sourceMaterialPath',
                        isLike: false,
                        editable: false,
                        fieldLabel: i18n.getKey('源物料路径'),
                    },
                    {
                        xtype: 'textfield',
                        name: 'targetMaterialPath',
                        itemId: 'targetMaterialPath',
                        isLike: false,
                        editable: false,
                        fieldLabel: i18n.getKey('目标物料路径'),
                    },
                    {
                        xtype: 'combo',
                        fieldLabel: i18n.getKey('计价方式'),
                        isLike: false,
                        haveReset: true,
                        editable: false,
                        allowBlank: true,
                        name: 'craftPriceConfig.priceType',
                        itemId: 'priceType',
                        valueField: 'value',
                        displayField: 'display',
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
                ]
            }
        }
        me.callParent();
    },
    constructor: function (config) {
        var me = this;
        me.initConfig(config);
        me.callParent([config]);
    },
})