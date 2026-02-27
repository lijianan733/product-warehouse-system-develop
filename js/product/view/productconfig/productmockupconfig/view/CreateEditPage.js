/**
 * @author xiu
 * @date 2024/3/12
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productmockupconfig.view.CreateLayersConfig',
    'CGP.product.view.productconfig.productmockupconfig.controller.Controller',
])
Ext.define('CGP.product.view.productconfig.productmockupconfig.view.CreateEditPage', {
    extend: 'Ext.ux.ui.EditPage',
    alias: 'widget.createEditPage',
    block: 'product/productconfig',
    gridPage: 'productmockupconfig.html',
    initComponent: function () {
        var me = this,
            id = JSGetQueryString('id'),
            iframeId = JSGetQueryString('iframeId'),
            attributeVersionId = JSGetQueryString('attributeVersionId'),
            productConfigId = JSGetQueryString('productConfigId'),
            url = mockupPath + 'api/productConfigMockups' + (id ? `/${id}` : ''),
            createStatusStoreData = [
                {
                    type: '草稿',
                    value: 1
                },
                {
                    type: '测试',
                    value: 2
                }
            ],
            editStatusStoreData = [
                {
                    type: '上线',
                    value: 3
                }
            ],
            statusStoreData = id ? [...createStatusStoreData, ...editStatusStoreData] : createStatusStoreData,
            controller = Ext.create('CGP.product.view.productconfig.productmockupconfig.controller.Controller'),
            filter = [{
                name: 'productConfigId',
                type: 'number',
                value: productConfigId
            }]

        attributeVersionId && filter.push({
            name: 'versionedAttribute._id',
            operator: 'exactMatch',
            type: 'string',
            value: attributeVersionId
        })

        var store = Ext.create('CGP.product.view.productconfig.productdesignconfig.store.ProductDesignCfgStore', {
            params: {
                filter: Ext.JSON.encode(filter)
            }
        });

        me.config = {
            block: me.block,
            tbarCfg: {
                btnSave: {
                    handler: function () {
                        me.form.submitForm({
                            callback: function (data, operation, success) {
                                if (success) {
                                    me.toolbar.buttonCreate.enable();
                                    me.toolbar.buttonCopy.enable();
                                    Ext.Msg.alert('提示', '保存成功', function (btn) {
                                        var syncMockUpConfigArray = data.get('syncMockUpConfig'),
                                            isValidSyncMockUpConfig = syncMockUpConfigArray?.every(item => {
                                                return item === true;
                                            }),
                                            isSyncMockUpConfig = syncMockUpConfigArray?.length ? isValidSyncMockUpConfig : false;

                                        if (isSyncMockUpConfig) {
                                            var mockUpConfigUrl = adminPath + 'api/mockupGenerateConfigs',
                                                filterParams = [{
                                                    "name": "productConfigMockupId",
                                                    "value": +id,
                                                    "type": "number"
                                                }],
                                                mockUpConfigAllData = JSGetQueryAllData(mockUpConfigUrl, filterParams);

                                            mockUpConfigAllData.forEach(item => {
                                                var {_id} = item,
                                                    mockupUrl = adminPath + `api/mockupGenerateConfigs/${_id}?attributeVersionId=${attributeVersionId}`,
                                                    mockupData = item;

                                                mockupData['draft'] = false;
                                                JSAsyncEditQuery(mockupUrl, mockupData, true, function (require, success, response) {
                                                    if (success) {
                                                        var responseText = Ext.JSON.decode(response.responseText);
                                                        if (responseText.success) {
                                                            JSShowNotification({
                                                                type: 'success',
                                                                title: '同步成功!',
                                                            })
                                                        }
                                                    }
                                                }, '修改成功')
                                            })
                                        }
                                        // controller.JSTabPanelClose(iframeId);
                                    })
                                }
                            }
                        });
                    }
                },
            },
            formCfg: {
                model: 'CGP.product.view.productconfig.productmockupconfig.model.MockuptemplateModel',
                remoteCfg: false,
                layout: 'vbox',
                fieldDefaults: {
                    labelWidth: 140,
                },
                items: [
                    {
                        xtype: 'numberfield',
                        fieldLabel: i18n.getKey('id'),
                        itemId: 'id',
                        name: 'id',
                        hidden: true,
                    },
                    {
                        xtype: 'numberfield',
                        fieldLabel: i18n.getKey('productConfigId'),
                        itemId: 'productConfigId',
                        name: 'productConfigId',
                        hidden: true,
                        value: productConfigId
                    },
                    {
                        name: 'status',
                        xtype: 'combo',
                        editable: false,
                        allowBlank: false,
                        fieldLabel: i18n.getKey('status'),
                        itemId: 'status',
                        store: Ext.create('Ext.data.Store', {
                            fields: ["type", "value"],
                            data: statusStoreData,
                        }),
                        displayField: 'type',
                        valueField: 'value',
                        queryMode: 'local',
                        value: 1,
                        listeners: {
                            change: function (comp, value) {
                                if (value) {
                                    var form = comp.ownerCt,
                                        isRelease = value === 3,
                                        syncMockUpConfig = form.getComponent('syncMockUpConfig');

                                    syncMockUpConfig.setVisible(isRelease);
                                    syncMockUpConfig.setDisabled(!isRelease);
                                }
                            }
                        }

                    },
                    {
                        xtype: "textfield",
                        name: "configVersion",
                        readOnly: true,
                        fieldStyle: 'background-color:silver',
                        fieldLabel: i18n.getKey('configVersion'),
                        itemId: 'configVersion',
                        listeners: {
                            afterrender: function (comp) {
                                if (!id) {
                                    const url = adminPath + 'api/productConfigMockups?page=1&start=0&limit=25&filter=' +
                                            `[{"name":"productConfigId","operator":"exactMatch","value": ${productConfigId},"type":"number"}]`,
                                        data = controller.getQuery(url);
                                    comp.setValue(data.length + 1);
                                }
                            }
                        }
                    },
                    {
                        xtype: 'gridcombo',
                        itemId: 'designCompatibilityIds',
                        name: 'designCompatibilityIds',
                        allowBlank: false,
                        editable: false,
                        fieldLabel: i18n.getKey('兼容的design列表'),
                        multiSelect: true,
                        displayField: 'id',
                        valueField: 'id',
                        store: store,
                        matchFieldWidth: false,
                        diyGetValue: function () {
                            const me = this,
                                result = [];

                            Object.values(me.getValue()).forEach(item => {
                                result.push(item['id'])
                            })
                            return result
                        },
                        diySetValue: function (data) {
                            const me = this,
                                result = [];

                            if (data) {
                                data.forEach(item => {
                                    if (item) {
                                        const url = adminPath + `api/productConfigDesigns/${item}`,
                                            data = controller.getQuery(url);

                                        data && result.push(data);
                                    }
                                })
                            }
                            me.setValue(result);
                        },
                        gridCfg: {
                            store: store,
                            height: 280,
                            autoScroll: true,
                            width: 600,
                            columns: [
                                {
                                    dataIndex: 'id',
                                    width: 80,
                                    text: i18n.getKey('id')
                                },
                                {
                                    text: i18n.getKey('status'),
                                    width: 200,
                                    dataIndex: 'status',
                                    renderer: function (value, metadata, record) {
                                        var statusGather = {
                                            1: '草稿',
                                            2: '测试',
                                            3: '上线'
                                        }
                                        return statusGather[value || 1];
                                    }
                                },
                                {
                                    text: i18n.getKey('配置版本'),
                                    width: 200,
                                    dataIndex: 'configVersion',
                                },
                                {
                                    text: i18n.getKey('子版本'),
                                    width: 200,
                                    dataIndex: 'modifyVersion',
                                },
                                {
                                    text: i18n.getKey('属性版本'),
                                    width: 200,
                                    dataIndex: 'versionedAttributeIds',
                                },
                            ],
                            bbar: Ext.create('Ext.PagingToolbar', {
                                store: store,
                                displayInfo: true, // 是否 ? 示， 分 ? 信息
                                displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                emptyMsg: i18n.getKey('noData')
                            })
                        }
                    },
                    {
                        xtype: 'checkboxgroup',
                        fieldLabel: '同步完备mockup',
                        name: 'syncMockUpConfig',
                        itemId: 'syncMockUpConfig',
                        allowBlank: true,
                        readOnly: false,
                        hidden: true,
                        disabled: true,
                        items: [
                            {
                                boxLabel: '是',
                                name: 'value',
                                inputValue: true,
                            },
                        ],
                        listeners: {
                            afterrender: function (comp) {
                                setTimeout(item => {
                                    comp.setValue({value: true})
                                }, 1000)
                            }
                        }
                    },
                    {
                        xtype: 'textarea',
                        fieldLabel: i18n.getKey('description'),
                        itemId: 'description',
                        name: 'description',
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
    }
    ,
    diyGetValue: function () {
        const me = this,
            result = {},
            items = me.items.items;
        items.forEach(item => {
            const {name} = item;
            result[name] = item.diyGetValue ? item.diyGetValue() : item.getValue();
        })
        return result;
    }
    ,
    diySetValue: function (data) {
        const me = this,
            form = me.getComponent('form'),
            items = form.items.items;

        if (data) {
            items.forEach(item => {
                const {itemId, name} = item;
                if (name) {
                    item.diySetValue ? item.diySetValue(data[itemId]) : item.setValue(data[itemId]);
                }
            })
        }
    }
    ,
})
