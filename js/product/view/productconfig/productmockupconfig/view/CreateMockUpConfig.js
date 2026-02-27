/**
 * @author xiu
 * @date 2024/3/12
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productmockupconfig.view.CreateLayersConfig',
    'CGP.product.view.productconfig.productmockupconfig.controller.Controller',
    'CGP.product.view.productconfig.productmockupconfig.view.CreateMockUpTemplateManage',
])

Ext.define('CGP.product.view.productconfig.productmockupconfig.view.CreateMockUpConfig', {
    extend: 'Ext.ux.ui.GridPage',
    alias: 'widget.createMockUpConfig',
    store: null,
    propertyModelId: null,
    block: 'product/productconfig',
    editPage: 'productmockupconfigedit.html',
    i18nblock: i18n.getKey('mockup配置'),
    initComponent: function () {
        var me = this,
            productId = JSGetQueryString('productId'),
            attributeVersionId = JSGetQueryString('attributeVersionId'),
            productConfigDesignId = JSGetQueryString('productConfigDesignId'),
            productConfigMockupId = JSGetQueryString('productConfigMockupId'),
            controller = Ext.create('CGP.product.view.productconfig.productmockupconfig.controller.Controller');

        me.config = {
            block: me.block,
            gridCfg: {
                store: me.store,
                addActionItem: [
                    {
                        iconCls: 'icon_test icon_margin',
                        tooltip: '测试mockup执行条件',
                        handler: function (view, rowIndex, colIndex) {
                            var m = me.grid.getStore().getAt(rowIndex),
                                id = m.get('_id');

                            Ext.create('Ext.window.Window', {
                                layout: 'fit',
                                modal: true,
                                constrain: true,
                                title: i18n.getKey('测试mockup执行条件'),
                                items: [
                                    {
                                        xtype: 'errorstrickform',
                                        itemId: 'form',
                                        defaults: {
                                            margin: '10 25 5 25',
                                        },
                                        layout: 'vbox',
                                        items: [
                                            {
                                                xtype: 'textfield',
                                                margin: '10 25 5 25',
                                                fieldLabel: i18n.getKey('propertyModelId'),
                                                name: 'propertyModelId',
                                                itemId: 'propertyModelId',
                                                allowBlank: false,
                                                value: me.propertyModelId
                                            },
                                        ]
                                    },
                                ],
                                bbar: {
                                    xtype: 'bottomtoolbar',
                                    saveBtnCfg: {
                                        handler: function (btn) {
                                            var win = btn.ownerCt.ownerCt,
                                                form = win.getComponent('form'),
                                                formData = form.getValues();


                                            if (form.isValid()) {
                                                const {propertyModelId} = formData,
                                                    result = me.getTestResult(id, propertyModelId, productConfigMockupId),
                                                    {isValid, expressionError} = result;

                                                if (result) {
                                                    Ext.create('Ext.window.Window', {
                                                        layout: 'fit',
                                                        modal: true,
                                                        constrain: true,
                                                        title: i18n.getKey('提示'),
                                                        items: [
                                                            {
                                                                xtype: 'errorstrickform',
                                                                itemId: 'form',
                                                                defaults: {
                                                                    labelWidth: 50,
                                                                    margin: '10 25 5 25',
                                                                },
                                                                layout: 'vbox',
                                                                items: [
                                                                    {
                                                                        xtype: 'displayfield',
                                                                        margin: '10 25 5 25',
                                                                        fieldLabel: i18n.getKey('结果'),
                                                                        value: JSCreateFont(isValid ? 'green' : 'red', true, '执行条件' + (isValid ? '生效' : '不生效'))
                                                                    },
                                                                    {
                                                                        xtype: 'displayfield',
                                                                        margin: '10 25 5 25',
                                                                        hidden: isValid,
                                                                        fieldLabel: i18n.getKey('原因'),
                                                                        height: expressionError ? 130 : 'auto',
                                                                        maxWidth: 500,
                                                                        value: expressionError || '执行条件未生效!'
                                                                    },
                                                                ]
                                                            },
                                                        ],
                                                        bbar: {
                                                            xtype: 'bottomtoolbar',
                                                            saveBtnCfg: {
                                                                hidden: true
                                                            },
                                                            cancelBtnCfg: {
                                                                iconCls: 'icon_agree',
                                                                text: '确定'
                                                            }
                                                        },
                                                    }).show();

                                                    win.close();
                                                }
                                            }
                                        }
                                    }
                                },
                            }).show();
                        }
                    }
                ],
                editActionHandler: function (grid, rowIndex, colIndex) {
                    var m = me.grid.getStore().getAt(rowIndex),
                        id = m.get('_id'),
                        templateCode = m.get('templateCode'),
                        iframeId = 'mockupconfigedit_edit';

                    console.log(templateCode);
                    var src = path + `partials/product/productconfig/mockupconfigedit.html` +
                            `?id=${id}` +
                            `&productId=${productId}` +
                            `&attributeVersionId=${attributeVersionId}` +
                            `&productConfigDesignId=${productConfigDesignId}` +
                            `&iframeId=${iframeId}` +
                            `&productConfigMockupId=${productConfigMockupId}`,
                        title = i18n.getKey('edit') + i18n.getKey('mockup模板') + `(${templateCode})`;

                    controller.JSTabPanelOpen(src, title, iframeId);
                },
                columns: [
                    {
                        text: i18n.getKey('id'),
                        width: 120,
                        dataIndex: '_id',
                        sortable: true
                    },
                    {
                        xtype: 'imagecolumn',
                        dataIndex: 'previewUrl',
                        width: 150,
                        text: i18n.getKey('预览图'),
                        //订单的缩略图特殊位置
                        buildUrl: function (value, metadata, record) {
                            return imageServer + value;
                        },
                        //订单的缩略图特殊位置
                        buildPreUrl: function (value, metadata, record) {
                            return imageServer + value;
                        },
                        buildTitle: function (value, metadata, record) {
                            var imageName = record.get('templateCode');
                            return i18n.getKey('查看') + ` < ${imageName} > ` + i18n.getKey('预览图');
                        },
                    },
                    {
                        text: i18n.getKey('status'),
                        width: 100,
                        dataIndex: 'draft',
                        renderer: function (value, metadata, record) {
                            var statusGather = {
                                    true: {
                                        text: i18n.getKey('草稿'),
                                        color: 'orange'
                                    },
                                    false: {
                                        text: i18n.getKey('完备'),
                                        color: 'green'
                                    }
                                },
                                {text, color} = statusGather[value];

                            return JSCreateFont(color, true, text);
                        }
                    },
                    {
                        xtype: 'componentcolumn',
                        text: i18n.getKey('operation'),
                        autoSizeColumn: false,
                        width: 110,
                        dataIndex: 'draft',
                        renderer: function (value, metadata, record, row, col, store) {
                            var id = record.get('_id');
                            return {
                                xtype: 'toolbar',
                                layout: 'column',
                                style: 'padding:0',
                                default: {
                                    width: 100
                                },
                                items: [
                                    {
                                        text: i18n.getKey('options'),
                                        width: '100%',
                                        flex: 1,
                                        menu: {
                                            xtype: 'menu',
                                            items: [
                                                {
                                                    text: i18n.getKey('查看mock记录'),
                                                    disabledCls: 'menu-item-display-none',
                                                    handler: function () {
                                                        controller.createMockRecord(id);
                                                    }
                                                },
                                            ]
                                        }
                                    }
                                ]
                            };
                        }
                    },
                    {
                        width: 100,
                        dataIndex: 'sortOrder',
                        text: i18n.getKey('序号'),
                    },
                    {
                        text: i18n.getKey('模板'),
                        width: 400,
                        dataIndex: 'templateCode',
                    },
                    {
                        text: i18n.getKey('显示名称'),
                        width: 200,
                        dataIndex: 'name',
                    },
                    {
                        text: i18n.getKey('备注'),
                        width: 200,
                        dataIndex: 'remark',
                    },
                    {
                        xtype: 'atagcolumn',
                        text: i18n.getKey('图层'),
                        dataIndex: 'layerFillConfigs',
                        flex: 1,
                        getDisplayName: function (value, metaData, record) {
                            return `图层数量: ${value.length} ` + JSCreateHyperLink();
                        },
                        clickHandler: function (value, metaData, record) {
                            Ext.create('Ext.window.Window', {
                                width: 1200,
                                layout: 'fit',
                                modal: true,
                                constrain: true,
                                title: i18n.getKey('查看_图层'),
                                items: [
                                    {
                                        xtype: 'errorstrickform',
                                        itemId: 'COLOR',
                                        defaults: {
                                            margin: '10 25 5 25',
                                        },
                                        layout: 'fit',
                                        items: [
                                            {
                                                xtype: 'create_layers_config',
                                                name: 'layers',
                                                itemId: 'layers',
                                                margin: '20 30 20 30',
                                                layerType: 'layerConfig',
                                                width: '100%',
                                                readOnly: true,
                                                listeners: {
                                                    afterrender: function (comp) {
                                                        comp.diySetValue(value)
                                                    }
                                                }
                                            },
                                        ]
                                    }
                                ],
                            }).show();
                        }
                    },
                ]
            },
            tbarCfg: {
                hiddenButtons: [],
                btnCreate: {
                    handler: function () {
                        var iframeId = 'mockupconfigedit_edit',
                            src = path + `partials/product/productconfig/mockupconfigedit.html` +
                                `?productId=${productId}` +
                                `&iframeId=${iframeId}` +
                                `&attributeVersionId=${attributeVersionId}` +
                                `&productConfigDesignId=${productConfigDesignId}` +
                                `&productConfigMockupId=${productConfigMockupId}`,
                            title = i18n.getKey('edit') + i18n.getKey('mockup模板');

                        controller.JSTabPanelOpen(src, title, iframeId);
                    }
                },
                btnExport: {
                    disabled: false,
                    text: '测试',
                    iconCls: 'icon_test',
                    // 显示提示通知
                    showNotification: function (modal) {
                        function showStackContext(modal) {
                            const context = document.getElementsByTagName('body')[0];
                            if (typeof window.stackContext === 'undefined') {
                                window.stackContext = new PNotify.Stack({
                                    dir1: 'up',
                                    dir2: 'left',
                                    firstpos1: 25,
                                    firstpos2: 25,
                                    context: context
                                });
                            }
                            if (typeof window.stackContextModeless === 'undefined') {
                                window.stackContextModeless = new PNotify.Stack({
                                    dir1: 'up',
                                    dir2: 'left',
                                    firstpos1: 25,
                                    firstpos2: 25,
                                    context: context,
                                    modal: false,
                                    maxOpen: Infinity
                                });
                            }
                            if (typeof window.stackContextModal === 'undefined') {
                                window.stackContextModal = new PNotify.Stack({
                                    dir1: 'down',
                                    firstpos1: 25,
                                    context: context,
                                    modal: true,
                                    maxOpen: Infinity
                                });
                            }
                            const opts = Ext.Object.merge({
                                type: 'info',
                                title: 'Over Here',
                                text: "Check me out. I'm in a different stack.",
                                stack: window.stackContextModeless, //window.stackContext / window.stackContextModal / window.stackContextModeless
                                callback: function () {
                                }
                            }, modal);

                            PNotify.alert(opts);
                            opts.callback()
                        }

                        showStackContext(modal);
                    },
                    handler: function (btn) {
                        Ext.create('CGP.product.view.productconfig.productmockupconfig.view.CreateMockUpTest', {
                            productId: productId,
                            propertyModelId: me.propertyModelId,
                            productConfigMockupId: productConfigMockupId,
                            width: 500,
                        }).show()
                        /*btn.showNotification({
                            title: '暂无状态历史记录',
                            type: 'info',
                            text: '',
                        })*/
                    }
                },
                btnImport: {
                    disabled: false,
                    text: '拷贝',
                    iconCls: 'icon_copy',
                    handler: function (btn) {
                        var grid = me.grid,
                            store = me.grid.getStore(),
                            selected = grid.getSelectionModel().getSelection();

                        controller.createSelectCopyWay(selected, store, productConfigMockupId);
                    }
                },
                btnConfig: {
                    text: '修改状态',
                    width: 100,
                    disabled: false,
                    tooltip: '批量修改模板状态',
                    iconCls: 'icon_config',
                    handler: function (btn) {
                        var grid = me.grid,
                            store = me.grid.getStore(),
                            selected = grid.getSelectionModel().getSelection();

                        if (selected?.length) {
                            Ext.create('Ext.window.Window', {
                                layout: 'fit',
                                modal: true,
                                constrain: true,
                                title: i18n.getKey('批量修改状态'),
                                items: [
                                    {
                                        xtype: 'errorstrickform',
                                        itemId: 'form',
                                        defaults: {
                                            margin: '10 25 5 25',
                                        },
                                        layout: 'vbox',
                                        items: [
                                            {
                                                xtype: 'combo',
                                                margin: '10 25 5 25',
                                                fieldLabel: i18n.getKey('状态'),
                                                name: 'draft',
                                                itemId: 'draft',
                                                valueField: 'value',
                                                displayField: 'display',
                                                editable: false,
                                                value: false,
                                                store: {
                                                    fields: ['value', 'display'],
                                                    data: [
                                                        {
                                                            value: false,
                                                            display: i18n.getKey('完备')
                                                        },
                                                        {
                                                            value: true,
                                                            display: i18n.getKey('草稿')
                                                        }
                                                    ]
                                                },
                                                allowBlank: false,
                                            },
                                        ]
                                    },
                                ],
                                bbar: {
                                    xtype: 'bottomtoolbar',
                                    saveBtnCfg: {
                                        getLayerFillConfigsStatus: function (data, status) {
                                            return data.every(item => {
                                                const {data} = item,
                                                    {_id, templateCode, layerFillConfigs} = data,
                                                    isLayersStatus = controller.getCheckData(layerFillConfigs);

                                                if (!(isLayersStatus && status)) {
                                                    return Ext.Msg.alert('提示', `请完备 ${templateCode} 模板的图层配置!`)
                                                }

                                                return isLayersStatus || status;
                                            })
                                        },
                                        setDataStatus: function (status, selectedData, callBack) {
                                            var me = this,
                                                isStatus = me.getLayerFillConfigsStatus(selectedData, status);
                                            isStatus && 
                                            selectedData.forEach(item => {
                                                const {data} = item,
                                                    {_id, templateCode,} = data,
                                                    url = adminPath + 'api/mockupGenerateConfigs/' + _id;

                                                data['draft'] = status;
                                                controller.asyncEditQuery(url, data, true, function (require, success, response) {
                                                    if (success) {
                                                        var responseText = Ext.JSON.decode(response.responseText);
                                                        if (responseText.success) {
                                                            const data = responseText.data;
                                                            callBack(data);
                                                        }
                                                    }
                                                }, '修改成功')
                                            })
                                        },
                                        handler: function (btn) {
                                            var win = btn.ownerCt.ownerCt,
                                                form = win.getComponent('form'),
                                                formData = form.getValues(),
                                                {draft} = formData;

                                            if (form.isValid()) {
                                                btn.setDataStatus(draft, selected, function (data) {
                                                    win.close();
                                                    store.load();
                                                });
                                            }
                                        }
                                    }
                                },
                            }).show();
                        } else {
                            Ext.Msg.alert('提示', '请选择至少一条数据');
                        }
                    }
                },
                btnHelp: {
                    xtype: 'numberfield',
                    hideTrigger: true,
                    width: 150,
                    height: 20,
                    emptyText: '请输入propertyModelId',
                    listeners: {
                        change: function (comp, value) {
                            me.propertyModelId = value;
                        }
                    }
                },
            },
            filterCfg: {
                header: false,
                items: [
                    {
                        xtype: 'textfield',
                        name: '_id',
                        itemId: '_id',
                        isLike: false,
                        fieldLabel: i18n.getKey('id'),
                    },
                    {
                        xtype: 'numberfield',
                        name: 'productConfigMockupId',
                        itemId: 'productConfigMockupId',
                        isLike: false,
                        hidden: true,
                        fieldLabel: i18n.getKey('productConfigMockupId'),
                        listeners: {
                            afterrender: function (field) {
                                var productConfigMockupId = JSGetQueryString('productConfigMockupId');

                                productConfigMockupId && field.setValue(productConfigMockupId)
                            }
                        }
                    },
                    {
                        xtype: 'textfield',
                        name: 'templateCode',
                        itemId: 'templateCode',
                        isLike: false,
                        fieldLabel: i18n.getKey('模板'),
                    },
                    {
                        xtype: 'textfield',
                        name: 'name',
                        itemId: 'name',
                        isLike: false,
                        fieldLabel: i18n.getKey('显示名称'),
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
