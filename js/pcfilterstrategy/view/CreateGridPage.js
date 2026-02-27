/**
 * @author xiu
 * @date 2023/7/11
 */
Ext.define('CGP.pcfilterstrategy.view.CreateGridPage', {
    extend: 'Ext.ux.ui.GridPage',
    alias: 'widget.createGridPage',
    store: null,
    block: 'pcfilterstrategy',
    editPage: 'edit.html',
    i18nblock: i18n.getKey('PC视图操作'),
    initComponent: function () {
        var me = this,
            type = JSGetQueryString('type'),
            controller = Ext.create('CGP.pcfilterstrategy.controller.Controller'),
            storeData = [
                {
                    key: 'Composing',
                    value: 'Composing',
                    menu: [
                        {
                            key: 'Composing-CMYK',
                            value: 'Composing-CMYK'
                        },
                        {
                            key: 'Composing-SCODIX',
                            value: 'Composing-SCODIX'
                        },
                        {
                            key: 'Composing-FOIL',
                            value: 'Composing-FOIL'
                        },
                        {
                            key: 'Composing-DIECUT',
                            value: 'Composing-DIECUT'
                        },
                        {
                            key: 'Composing-LED',
                            value: 'Composing-LED'
                        },
                        {
                            key: 'Composing-LASER',
                            value: 'Composing-LASER'
                        },
                        {
                            key: 'Composing-VIEW',
                            value: 'Composing-VIEW'
                        },
                        {
                            key: 'Composing-EMBOSSING',
                            value: 'Composing-EMBOSSING'
                        },
                        {
                            key: 'Composing-DEBOSSING',
                            value: 'Composing-DEBOSSING'
                        },
                    ],
                },
                {
                    key: 'Builder-Edit',
                    value: 'Builder-Edit'
                },
                {
                    key: 'Cart-Preview',
                    value: 'Cart-Preview'
                },
                {
                    key: 'Builder-Preview',
                    value: 'Builder-Preview'
                },
                {
                    key: 'Mock-Up',
                    value: 'Mock-Up'
                },
                {
                    key: 'Production-Preview',
                    value: 'Production-Preview'
                },
            ],
            composing = storeData[0],
            {menu} = composing,
            relatedId = JSGetQueryString('relatedId') || '',
            btnCreateMenu = [],
            selectLength = (storeData.length - 1) + menu.length;
        storeData.forEach(item => {
            var key = item.key,
                comp = {
                    text: i18n.getKey(key),
                    name: key,
                    itemId: key,
                    disabledCls: 'menu-item-display-none',
                    handler: function () {
                        var name = this.name;
                        controller.openPage(me, name, type);
                    }
                }
            if (item?.menu) {
                const array = [];
                item.menu.forEach(menuItem => {
                    array.push(
                        {
                            text: i18n.getKey(menuItem.key),
                            name: menuItem.key,
                            itemId: menuItem.key,
                            disabledCls: 'menu-item-display-none',
                            handler: function () {
                                var name = this.name;
                                controller.openPage(me, name, type);
                            }
                        }
                    )
                })

                comp = {
                    text: i18n.getKey(key),
                    name: key,
                    itemId: key,
                    disabledCls: 'menu-item-display-none',
                    menu: array
                }
            }
            btnCreateMenu.push(comp)
        })

        me.store.on('load', function () {
            var addBtn = me.toolbar.getComponent('add');
            me.store.getCount() >= selectLength && addBtn.setDisabled(true);
        })
        me.store.on('remove', function () {
            var addBtn = me.toolbar.getComponent('add');
            addBtn.setDisabled(false);
        })

        me.config = {
            block: me.block,
            gridCfg: {
                store: me.store,
                editActionHandler: function (grid, rowIndex, colIndex) {
                    var m = me.grid.getStore().getAt(rowIndex);
                    JSOpen({
                        id: me.block + me.editSuffix,
                        url: path + 'partials/' + me.block + '/' + me.editPage +
                            '?id=' + m.get(m.idProperty) + '&isReadOnly=' + me.isReadOnly + '&type=' + type + '&relatedId=' + relatedId,
                        title: (me.isReadOnly ? i18n.getKey('check') : me.pageText.edit) + '_' + i18n.getKey('PC视图操作') + '(' + m.get(m.idProperty) + ')',
                        refresh: true
                    });
                },
                columns: [
                    {
                        text: i18n.getKey('id'),
                        sortable: false,
                        dataIndex: '_id',
                    },
                    {
                        text: i18n.getKey('作用目标'),
                        dataIndex: 'name',
                        sortable: false,
                        width: 200,
                    },
                    {
                        text: i18n.getKey('description'),
                        dataIndex: 'description',
                        sortable: false,
                        width: 200,
                    },
                    /*{
                        text: i18n.getKey('type'),
                        dataIndex: 'type',
                        width: 200,
                    },*/
                    {
                        text: i18n.getKey('operation'),
                        dataIndex: 'isInclude',
                        width: 200,
                        renderer: function (value, metaData, record) {
                            return value ? '保留' : '去除';
                        }
                    },
                    {
                        xtype: 'atagcolumn',
                        text: i18n.getKey('过滤方式'),
                        flex: 1,
                        dataIndex: 'filters',
                        getDisplayName: function (value) {
                            return '<a href="#">' + i18n.getKey('check') + '</a>'
                        },
                        clickHandler: function (value, metadata, record) {
                            Ext.create('CGP.pcfilterstrategy.view.CreateWindow', {
                                title: i18n.getKey('check') + '_' + i18n.getKey('过滤方式'),
                                maxWidth: 1100,
                                maxHeight: 700,
                                bottomBtn: ['->',
                                    {
                                        xtype: 'button',
                                        iconCls: 'icon_agree',
                                        itemId: 'confirm',
                                        text: i18n.getKey('confirm'),
                                        handler: function (btn) {
                                            var me = btn.ownerCt.ownerCt;
                                            me.close();
                                        }
                                    }
                                ],
                                layout: {
                                    type: 'column',
                                    columns: 2
                                },
                                listeners: {
                                    afterrender: function (comp) {
                                        var title = {
                                            'com.qpp.cgp.domain.bom.runtime.view.LayerFilter': 'LayerFilter',
                                            'com.qpp.cgp.domain.bom.runtime.view.DisplayObjectFilter': 'DisplayObjectFilter',
                                        };
                                        value.forEach(item => controller.createFieldSet(comp, title[item.clazz], item, true))
                                    }
                                }
                            }).show()
                        },
                        sortable: false,
                    },
                ]
            },
            tbarCfg: {
                btnCreate: {
                    xtype: 'button',
                    text: i18n.getKey('add'),
                    width: 100,
                    iconCls: 'icon_add',
                    itemId: 'add',
                    menu: btnCreateMenu,
                    handler: Ext.emptyFn,
                    listeners: {
                        click: function (view, record, item, index, e, eOpts) {
                            var url = adminPath + 'api/pageContentViews?page=1&limit=25&' +
                                    `filter=[
                                    {"name":"type","operator":"exactMatch","value":"${type}","type":"string"},
                                    {"name":"relatedId","operator":"exactMatch","value":"${relatedId}","type":"string"}
                                    ]`,
                                data = controller.getQuery(url),
                                [dataArray, menvArray] = [[], []],
                                menuItems = view.menu.items.items;

                            data.length >= 15 && me.store.load();
                            // 取存在多少数据
                            data.forEach(item => dataArray.push(item.name));
                            // 取按钮数据
                            menuItems.forEach(item => menvArray.push(item.name));
                            menvArray.forEach(menvArrayItem => {
                                var comp = view.menu.getComponent(menvArrayItem);

                                comp.setVisible(true);
                                dataArray.forEach(dataArrayItem => {
                                    if ([
                                        'Composing-CMYK',
                                        'Composing-SCODIX',
                                        'Composing-FOIL',
                                        'Composing-DIECUT',
                                        'Composing-LED',
                                        'Composing-LASER',
                                        'Composing-VIEW',
                                        'Composing-EMBOSSING',
                                        'Composing-DEBOSSING'
                                    ].includes(dataArrayItem)) {
                                        var composingComp = view.menu.getComponent('Composing'),
                                            dataArrayItemComp = composingComp.menu.getComponent(dataArrayItem);
                                        console.log(dataArrayItemComp)
                                        dataArrayItemComp.setVisible(false);
                                    }

                                    menvArrayItem === dataArrayItem && comp.setVisible(false)
                                });
                            })
                        }
                    }
                },
            },
            filterCfg: {
                items: [
                    {
                        xtype: 'numberfield',
                        name: '_id',
                        itemId: '_id',
                        hideTrigger: true,
                        isLike: false,
                        fieldLabel: i18n.getKey('id'),
                    },
                    {
                        xtype: 'combo',
                        name: 'type',
                        itemId: 'type',
                        isLike: false,
                        editable: false,
                        hidden: true,
                        haveReset: true,
                        store: Ext.create('Ext.data.Store', {
                            fields: ['value', 'display'],
                            data: [
                                {
                                    value: 'GLOBAL',
                                    display: 'GLOBAL'
                                },
                                {
                                    value: 'PRODUCT',
                                    display: 'PRODUCT'
                                },
                                {
                                    value: 'PMVT',
                                    display: 'PMVT'
                                },
                                {
                                    value: 'SMVT',
                                    display: 'SMVT'
                                },
                            ]
                        }),
                        valueField: 'value',
                        displayField: 'display',
                        fieldLabel: i18n.getKey('type'),
                    },
                    {
                        xtype: 'combo',
                        name: 'name',
                        itemId: 'name',
                        isLike: false,
                        editable: false,
                        haveReset: true,
                        store: Ext.create('Ext.data.Store', {
                            fields: ['value', 'display'],
                            data: storeData
                        }),
                        valueField: 'value',
                        displayField: 'display',
                        fieldLabel: i18n.getKey('作用目标'),
                    },
                    {
                        xtype: 'textfield',
                        name: 'description',
                        itemId: 'description',
                        hideTrigger: true,
                        isLike: false,
                        fieldLabel: i18n.getKey('description'),
                    },
                    {
                        xtype: 'textfield',
                        name: 'relatedId',
                        itemId: 'relatedId',
                        isLike: false,
                        hidden: true,
                        fieldLabel: i18n.getKey('relatedId'),
                    },
                    {
                        xtype: 'combo',
                        name: 'isInclude',
                        itemId: 'isInclude',
                        isLike: false,
                        editable: false,
                        haveReset: true,
                        fieldLabel: i18n.getKey('操作'),
                        store: Ext.create('Ext.data.Store', {
                            fields: ['key', 'value'],
                            data: [
                                {
                                    key: true,
                                    value: i18n.getKey('保留')
                                },
                                {
                                    key: false,
                                    value: i18n.getKey('去除')
                                },
                            ]
                        }),
                        valueField: 'key',
                        displayField: 'value',
                    },
                ]
            },
        }
        me.callParent();
    },
    constructor: function (config) {
        var me = this;
        me.initConfig(config);
        me.callParent([config]);
    },
})