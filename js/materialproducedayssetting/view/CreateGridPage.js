/**
 * @author xiu
 * @date 2025/9/26
 */
Ext.define('CGP.materialproducedayssetting.view.CreateGridPage', {
    extend: 'Ext.ux.ui.GridPage',
    alias: 'widget.createGridPage',
    store: null,
    block: 'materialproducedayssetting',
    editPage: 'edit.html',
    i18nblock: i18n.getKey('物料生产天数管理'),
    initComponent: function () {
        var me = this,
            manufactureCenterStore = Ext.create('CGP.manufactureproductionconfig.store.ManufactureproductionconfigStore'),
            controller = Ext.create('CGP.materialproducedayssetting.controller.Controller'),
            defaults = Ext.create('CGP.materialproducedayssetting.defaults.MaterialProduceDaysSettingDefaults'),
            {config, test} = defaults,
            {
                id,
                materialId,
                materialClazz
            } = config,
            materialProduceSettingData = controller.getMaterialProduceSetting(materialId),
            store = Ext.create('CGP.materialproducedayssetting.store.MaterialProduceDaysSettingStore', {
                data: materialProduceSettingData
            });

        me.config = {
            block: me.block,
            tbarCfg: {
                hiddenButtons: ['export', 'import'],
                btnCreate: {
                    handler: function () {
                        var url = path + "partials/" + me.block + "/" + me.editPage;
                        JSOpen({
                            id: me.block + me.editSuffix,
                            url: `${url}?materialId=${materialId}&materialClazz=${materialClazz}`,
                            title: i18n.getKey('新建_物料生产天数配置'),
                            refresh: true
                        });
                    }
                },
                btnDelete: {
                    // hidden: true, //暂时不让删
                    handler: function (btn) {
                        var queryGrid = btn.ownerCt.ownerCt.ownerCt,
                            grid = queryGrid.grid,
                            store = grid.store,
                            data = grid.getSelectionModel().getSelection();
                        
                        Ext.Msg.confirm('提示', '是否确定删除?', function (btn, text) {
                            if (btn === 'yes') {
                                data.forEach(item => {
                                    var {internalId} = item,
                                        url = adminPath + `api/materialProduceSetting/${internalId}`;
                                    
                                    JSDeleteQuery(url, function () {
                                        console.log('删除成功!');
                                    })
                                })
                                controller.setStoreLoad(materialId,store);
                            }
                        });
                    }
                },
                btnConfig: {
                    disabled: false,
                    text: i18n.getKey('系统默认生产天数'),
                    width: 150,
                    hidden: true,
                    handler: function () {
                        var url = adminPath + '',
                            // data = JSGetQuery(url),
                            data = {
                                day: 3
                            }

                        controller.createSystemDefaultProductDaysConfigFormWindow(data, function (data) {
                            console.log('修改成功!');
                            /*JSAsyncEditQuery(url, data, true, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        console.log(1);
                                    }
                                }
                            })*/
                        })
                    }
                },
                btnHelp: {
                    disabled: false,
                    text: '',
                    componentCls: "btnOnlyIcon",
                    tooltip: '暂时不开放删除配置!',
                    handler: function () {

                    }
                },
            },
            gridCfg: {
                store: store,
                // deleteAction: false,
                columnDefaults: {
                    align: 'center',
                },
                /*selModel: {
                    selType: 'rowmodel',
                    checkOnly: true
                },*/
                editActionHandler: function (grid, rowIndex, colIndex) {
                    var m = me.grid.getStore().getAt(rowIndex),
                        id = m.get(m.idProperty),
                        url = path + 'partials/' + me.block + '/' + me.editPage;

                    JSOpen({
                        id: me.block + me.editSuffix,
                        url: `${url}?_id=${id}&materialId=${materialId}&materialClazz=${materialClazz}`,
                        title: i18n.getKey(`编辑_物料生产天数配置 (${id})`),
                        refresh: true
                    });
                },
                deleteActionHandler: function (gridview, rowIndex, colIndex, view, event, record, dom) {
                    var removeId = record.getId(),
                        store = gridview.store,
                        url = adminPath + `api/materialProduceSetting/${removeId}`

                    Ext.Msg.confirm('提示', '是否确定删除?', function (btn, text) {
                        if (btn === 'yes') {
                            JSDeleteQuery(url, function () {
                                console.log('删除成功!');
                                controller.setStoreLoad(materialId,store);
                            });
                        }
                    });
                },
                columns: [
                    {
                        text: i18n.getKey('id'),
                        width: 300,
                        dataIndex: '_id',
                        sortable: true
                    },
                    {
                        text: i18n.getKey('描述'),
                        width: 300,
                        dataIndex: 'description',
                        sortable: true
                    },
                    {
                        text: i18n.getKey('生产基地'),
                        width: 300,
                        dataIndex: 'manufactureCenter',
                        sortable: true,
                        renderer: function (value, metaData, record) {
                            var {name} = value;
                            return name;
                        }
                    },
                    {
                        text: i18n.getKey('子物料是否存在配置') + `  <div class="icon_help" data-qtip="若父物料为配置会默认使用其子物料的配置!" style="width:15px;height:15px;display: inline-block"></div>`,
                        width: 300,
                        dataIndex: 'childSetting',
                        sortable: true,
                        renderer: function (value, metaData, record) {
                            return value ? '是' : '否';
                        }
                    },
                    {
                        xtype: 'atagcolumn',
                        minWidth: 100,
                        flex: 1,
                        dataIndex: 'table',
                        text: i18n.getKey('生产天数区间表'),
                        getDisplayName: function () {
                            return JSCreateHyperLink('查看');
                        },
                        clickHandler: function (value, metaData, record) {
                            var table = record.get('table'),
                                store = Ext.create('CGP.materialproducedayssetting.store.ProduceBufferDaysSettingStore', {
                                    data: table
                                })
                            
                            controller.createCheckProduceBufferDaysSettingGridWindow(store, function () {
                                console.log(1);
                            })
                        }
                    }
                ],
                pagingBar: false,
                dockedItems: [
                    {
                        xtype: 'pagingtoolbar',
                        store: store, // same store GridPanel is using
                        dock: 'bottom',
                        displayInfo: true,
                        height: 40,
                        inputItemWidth: 45,
                        width: 500,
                        doRefresh: function () {
                            var materialProduceSettingData = controller.getMaterialProduceSetting(materialId);

                            JSSetLoading(true);
                            setTimeout(() => {
                                JSSetLoading(false);
                                store.proxy.data = materialProduceSettingData;
                                store.load();
                            }, 1000);
                        },
                    }
                ]
            },
            filterCfg: {
                searchActionHandler: function (btn) { //重写本地查询
                    var me = this,
                        form = me.ownerCt.ownerCt,
                        searchcontainer = form.ownerCt,
                        store = searchcontainer.grid.store,
                        storeData = controller.getMaterialProduceSetting(materialId),
                        filterData = form.getQuery()

                    JSSetLoading(true);
                    setTimeout(() => {
                        JSSetLoading(false);
                        if (filterData.length) {
                            store.proxy.data = JSGetFilteredValues(filterData, storeData);
                        } else {
                            store.proxy.data = storeData;
                        }
                        store.load();
                    }, 1000);
                },
                items: [
                    {
                        xtype: 'numberfield',
                        name: '_id',
                        itemId: '_id',
                        isLike: false,
                        hideTrigger: true,
                        fieldLabel: i18n.getKey('id'),
                    },
                    {
                        xtype: 'textfield',
                        name: 'description',
                        itemId: 'description',
                        isLike: true,
                        hideTrigger: true,
                        fieldLabel: i18n.getKey('描述'),
                    },
                    {
                        xtype: 'gridcombo',
                        name: 'manufactureCenter._id',
                        itemId: 'manufactureCenter._id',
                        editable: false,
                        multiSelect: false,
                        matchFieldWidth: false,
                        haveReset: true,
                        fieldLabel: i18n.getKey('生产基地'),
                        displayField: 'name',
                        valueField: '_id',
                        store: manufactureCenterStore,
                        filterCfg: {
                            hidden: true
                        },
                        gridCfg: {
                            store: manufactureCenterStore,
                            width: 800,
                            height: 350,
                            autoScroll: true,
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    autoSizeColumn: false,
                                    itemId: 'rownumberer',
                                    width: 45,
                                    resizable: true,
                                    menuDisabled: true,
                                    tdCls: 'vertical-middle'
                                },
                                {
                                    text: i18n.getKey('id'),
                                    width: 120,
                                    dataIndex: '_id',
                                    sortable: true
                                },
                                {
                                    text: i18n.getKey('name'),
                                    width: 200,
                                    dataIndex: 'name',
                                    sortable: true
                                },
                                {
                                    text: i18n.getKey('code'),
                                    width: 150,
                                    dataIndex: 'code',
                                    sortable: true
                                },
                                {
                                    text: i18n.getKey('country'),
                                    flex: 1,
                                    dataIndex: 'countryCode',
                                    sortable: true
                                },
                            ],
                            bbar: Ext.create('Ext.PagingToolbar', {
                                store: manufactureCenterStore,
                                displayInfo: true, // 是否 ? 示， 分 ? 信息
                                displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                emptyMsg: i18n.getKey('noData')
                            })
                        },
                    },
                ],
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