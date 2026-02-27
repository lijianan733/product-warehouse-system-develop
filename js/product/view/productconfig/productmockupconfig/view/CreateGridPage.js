/**
 * @author xiu
 * @date 2024/3/12
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.controller.Controller',
])
Ext.define('CGP.product.view.productconfig.productmockupconfig.view.CreateGridPage', {
    extend: 'Ext.ux.ui.GridPage',
    alias: 'widget.createGridPage',
    store: null,
    block: 'product/productconfig',
    editPage: 'productmockupconfigedit.html',
    i18nblock: i18n.getKey('mockuptemplate'),
    initComponent: function () {
        var me = this,
            builderConfigTab = window.parent.Ext.getCmp('builderConfigTab'),
            versionedAttributeId = JSGetQueryString('versionedAttribute._id'),
            productConfigId = JSGetQueryString('productConfigId'),
            productId = JSGetQueryString('productId'),
            controller = Ext.create('CGP.product.view.productconfig.productmockupconfig.controller.Controller');

        me.config = {
            block: me.block,
            tbarCfg: {
                btnConfig: {
                    iconCls: 'icon_copy',
                    width: 100,
                    disabled: false,
                    text: i18n.getKey('copy') + i18n.getKey('config'),
                    handler: function () {
                        var grid = me.grid,
                            selected = grid.getSelectionModel().getSelection()[0],
                            {configVersion, productConfigId} = selected.data,
                            url = adminPath + `api/productConfigMockups/${productConfigId}/${configVersion}/duplication`;

                        controller.asyncEditQuery(url, {}, false, function (require, success, response) {
                            if (success) {
                                var responseText = Ext.JSON.decode(response.responseText);
                                if (responseText.success) {
                                    var data = responseText.data,
                                        {id, configVersion} = data;
                                    Ext.Msg.alert(i18n.getKey('提示'), i18n.getKey(`拷贝成功, 配置id: ${id}, 版本: ${configVersion}`), function () {
                                        grid.store.load();
                                    });
                                }
                            }
                        }, false)
                    }
                },
                btnCreate: {
                    handler: function () {
                        var iframeId = 'productmockupconfig_edit',
                            src = path + `partials/product/productconfig/productmockupconfigedit.html` +
                                `?productConfigId=${productConfigId}` +
                                `&productId=${productId}` +
                                `&iframeId=${iframeId}` +
                                `&attributeVersionId=${versionedAttributeId}`,
                            title = i18n.getKey('create') + i18n.getKey('mockup模板');

                        controller.JSTabPanelOpen(src, title, iframeId);
                    }
                },
            },
            gridCfg: {
                store: me.store,
                selModel: Ext.create("Ext.selection.CheckboxModel", {
                    injectCheckbox: 0,//checkbox位于哪一列，默认值为0
                    mode: "single",//multi,simple,single；默认为多选multi
                    checkOnly: false,//如果值为true，则只用点击checkbox列才能选中此条记录
                    allowDeselect: true,//如果值true，并且mode值为单选（single）时，可以通过点击checkbox取消对其的选择
                    enableKeyNav: true,//开启/关闭在网格内的键盘导航。
                    showHeaderCheckbox: false,//如果此项为false在复选框列头将不显示.,
                    hideHeaders: true
                }),
                editActionHandler: function (grid, rowIndex, colIndex) {
                    var m = me.grid.getStore().getAt(rowIndex),
                        id = m.get('id');

                    var iframeId = 'productmockupconfig_edit',
                        src = path + `partials/product/productconfig/productmockupconfigedit.html` +
                            `?id=${id}` +
                            `&iframeId=${iframeId}` +
                            `&productId=${productId}` +
                            `&productConfigId=${productConfigId}` +
                            `&attributeVersionId=${versionedAttributeId}`,
                        title = i18n.getKey('edit') + i18n.getKey('mockup模板');

                    controller.JSTabPanelOpen(src, title, iframeId);
                },
                columns: [
                    {
                        sortable: false,
                        text: i18n.getKey('operation'),
                        width: 120,
                        xtype: 'componentcolumn',
                        renderer: function (value, metadata, record) {
                            const id = record.get('id'),
                                productConfigDesignId = record.get('designCompatibilityIds')[0];
                            return {
                                xtype: 'button',
                                text: i18n.getKey('options'),
                                width: '100%',
                                height: 26,
                                ui: 'default-toolbar-small',
                                flex: 1,
                                menu: [
                                    {
                                        text: i18n.getKey('mockup配置'),
                                        handler: function () {
                                            var iframeId = 'mockuptemplatepage',
                                                src = path + `partials/product/productconfig/mockupconfig.html` +
                                                    `?productConfigMockupId=${id}` +
                                                    `&productConfigDesignId=${productConfigDesignId}` +
                                                    `&productId=${productId}` +
                                                    `&iframeId=${iframeId}` +
                                                    `&attributeVersionId=${versionedAttributeId}`,
                                                title = i18n.getKey('mockup模板') + `(${id})`;

                                            controller.JSTabPanelOpen(src, title, iframeId);
                                        }
                                    }
                                ]
                            }
                        }
                    },
                    {
                        text: i18n.getKey('id'),
                        width: 150,
                        dataIndex: 'id',
                    },
                    {
                        text: i18n.getKey('status'),
                        width: 120,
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
                        width: 120,
                        dataIndex: 'configVersion',
                    },
                    {
                        text: i18n.getKey('属性版本'),
                        width: 120,
                        hidden: !versionedAttributeId,
                        dataIndex: 'versionedAttributeIds',
                    },
                    {
                        text: i18n.getKey('兼容的design列表'),
                        width: 200,
                        dataIndex: 'designCompatibilityIds',
                    },
                    {
                        text: i18n.getKey('源配置'),
                        width: 200,
                        dataIndex: 'tags',
                    },
                    {
                        text: i18n.getKey('描述'),
                        flex: 1,
                        dataIndex: 'description',
                    },
                ]
            },
            filterCfg: {
                header: false,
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
                        xtype: 'numberfield',
                        name: 'structVersion',
                        itemId: 'structVersion',
                        isLike: false,
                        hideTrigger: true,
                        fieldLabel: i18n.getKey('配置版本'),
                    },
                    {
                        xtype: 'combo',
                        fieldLabel: i18n.getKey('状态'),
                        name: 'status',
                        itemId: 'status',
                        editable: false,
                        isLike: false,
                        valueField: 'value',
                        displayField: 'display',
                        store: Ext.create('Ext.data.Store', {
                            fields: [
                                'value', 'display'
                            ],
                            data: [
                                {
                                    value: 1,
                                    display: '草稿'
                                },
                                {
                                    value: 2,
                                    display: '测试'
                                },
                                {
                                    value: 3,
                                    display: '上线'
                                }
                            ]
                        })
                    },
                    {
                        xtype: 'numberfield',
                        name: 'productConfigId',
                        itemId: 'productConfigId',
                        hidden: true,
                        isLike: false,
                        fieldLabel: i18n.getKey('productConfigId'),
                        listeners: {
                            afterrender: function (field) {
                                var productConfigId = JSGetQueryString('productConfigId');

                                productConfigId && field.setValue(productConfigId)
                            }
                        }
                    },
                    {
                        name: "versionedAttribute._id",
                        xtype: "hiddenfield",
                        isLike: false,
                        fieldLabel: i18n.getKey('versionedAttribute._id'),
                        itemId: 'versionedAttribute._id',
                    }
                ]
            }
        };

        // 接收iframe数据 刷新store
        controller.loadStore(me.store);

        me.callParent();
    },
    constructor: function (config) {
        var me = this;
        me.initConfig(config);
        me.callParent([config]);
    },
})
