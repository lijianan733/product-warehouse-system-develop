/**
 * @author xiu
 * @date 2025/5/15
 */
Ext.define('CGP.manufactureproductionconfig.view.CreateGridPage', {
    extend: 'Ext.ux.ui.GridPage',
    alias: 'widget.createGridPage',
    store: null,
    block: 'manufactureproductionconfig',
    editPage: 'edit.html',
    i18nblock: i18n.getKey('生产基地配置'),
    initComponent: function () {
        var me = this,
            controller = Ext.create('CGP.manufactureproductionconfig.controller.Controller'),
            defaults = Ext.create('CGP.manufactureproductionconfig.defaults.ManufactureproductionconfigDefaults'),
            countriesStore = Ext.create('CGP.shippingquotationtemplatemanage.store.CountriesStore', {
                autoLoad: false,
            });
           
        me.config = {
            block: me.block,
            tbarCfg: {
                hiddenButtons: ['config', 'help'],
                btnCreate: {
                    handler: function () {
                        JSOpen({
                            id: me.block + me.editSuffix,
                            url: path + "partials/" + me.block + "/" + me.editPage,
                            title: me.pageText.create + '_' + me.i18nblock,
                            refresh: true
                        });
                    }
                },
                btnExport: {
                    disabled: false,
                    iconCls: 'icon_config',
                    text: '系统默认生产基地',
                    width: 150,
                    handler: function () {
                        var queryData = controller.getGlobalDefaultProductLocations();
                        controller.createGlobalDefaultProductLocationsWindow(queryData,function (){});
                    }
                },
                btnImport: {
                    disabled: false,
                    iconCls: 'icon_clear',
                    text: '清除全局缓存',
                    tooltip: '清除全局计算生产基地所产生的缓存,当修改生产基地配置时都应当清除一遍缓存!',
                    width: 120,
                    handler: function () {
                        Ext.Msg.confirm(i18n.getKey('提示'), i18n.getKey('是否清除全局缓存'), function (selector) {
                            if (selector === 'yes') {
                               controller.clearGlobalCacheQuery();
                            }
                        })
                    }
                }
            },
            gridCfg: {
                store: me.store,
                columns: [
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
                        width: 200,
                        dataIndex: 'countryCode',
                        sortable: true
                    },
                    {
                        text: i18n.getKey('state'),
                        width: 200,
                        dataIndex: 'state',
                        sortable: true
                    },
                    {
                        text: i18n.getKey('city'),
                        flex: 1,
                        dataIndex: 'city',
                        sortable: true
                    },
                ]
            },
            filterCfg: {
                items: [
                    {
                        xtype: 'numberfield',
                        name: 'id',
                        itemId: 'id',
                        hideTrigger: true,
                        isLike: false,
                        fieldLabel: i18n.getKey('id'),
                    },
                    {
                        xtype: 'textfield',
                        name: 'name',
                        itemId: 'name',
                        isLike: false,
                        fieldLabel: i18n.getKey('name'),
                    },
                    {
                        xtype: 'textfield',
                        name: 'code',
                        itemId: 'code',
                        isLike: false,
                        fieldLabel: i18n.getKey('code'),
                    },
                    {
                        xtype: 'gridcombo',
                        name: 'countryCode',
                        itemId: 'countryCode',
                        fieldLabel: i18n.getKey('country'),
                        isLike: false,
                        haveReset: true,
                        isHiddenCheckSelected: true,
                        displayField: 'isoCode2',
                        valueField: 'isoCode2',
                        store: countriesStore,
                        editable: false,
                        multiSelect: false,
                        matchFieldWidth: false,
                        diyGetValue: function () {
                            var me = this,
                                value = me.getValue(),
                                result = Object.keys(value)

                            return result;
                        },
                        defaultListConfig: {
                            multiSelect: false,
                        },
                        gridCfg: {
                            store: countriesStore,
                            height: 400,
                            width: 800,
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
                                    dataIndex: 'id',
                                },
                                {
                                    text: i18n.getKey('name'),
                                    dataIndex: 'name',
                                    width: 250,
                                },
                                {
                                    text: i18n.getKey('code'),
                                    dataIndex: 'isoCode2',
                                    flex: 1
                                },
                            ],
                            bbar: Ext.create('Ext.PagingToolbar', {
                                store: countriesStore,
                                displayInfo: true,
                            })
                        },
                        filterCfg: {
                            layout: {
                                type: 'column',
                                columns: 3
                            },
                            defaults: {
                                margin: 5,
                                isLike: false,
                            },
                            items: [
                                {
                                    xtype: 'numberfield',
                                    fieldLabel: i18n.getKey('id'),
                                    name: 'id',
                                    itemId: 'id',
                                    hideTrigger: true,
                                },
                                {
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('name'),
                                    name: 'name',
                                    itemId: 'name'
                                },
                                {
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('code'),
                                    name: 'isoCode2',
                                    itemId: 'isoCode2'
                                },
                            ]
                        },
                    },
                    {
                        xtype: 'textfield',
                        name: 'state',
                        itemId: 'state',
                        isLike: false,
                        fieldLabel: i18n.getKey('state'),
                    },
                    {
                        xtype: 'textfield',
                        name: 'city',
                        itemId: 'city',
                        isLike: false,
                        fieldLabel: i18n.getKey('city'),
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