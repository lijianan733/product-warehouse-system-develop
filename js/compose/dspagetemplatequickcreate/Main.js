/**
 * Created by nan on 2024/7/31
 */
Ext.Loader.syncRequire([
    'CGP.compose.dspagetemplatequickcreate.store.Store'
])
Ext.onReady(function () {
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('快速新建历史记录'),
        block: 'compose/dspagetemplatequickcreate',
        editPage: 'edit.html',
        //权限控制
        //accessControl: true,
        tbarCfg: {
            btnCreate: {
                xtype: 'splitbutton',
                text: i18n.getKey('快速新建'),
                width: 100,
                iconCls: 'icon_add',
                menu: {
                    items: [
                        {
                            text: i18n.getKey('大版SVG'),
                            handler: function (btn) {
                                JSOpen({
                                    id: 'quick_create_1',
                                    url: path + "partials/compose/dspagetemplatequickcreate/edit.html?type=IMPRESSION",
                                    title: i18n.getKey('快速新建大版SVG'),
                                    refresh: true
                                });
                            }
                        },
                        {
                            text: i18n.getKey('小版PDF'),
                            handler: function (btn) {
                                JSOpen({
                                    id: 'quick_create_2',
                                    url: path + "partials/compose/dspagetemplatequickcreate/edit.html?type=PAGE",
                                    title: i18n.getKey('快速新建小版PDF'),
                                    refresh: true
                                });
                            }
                        }
                    ]
                },
                handler: function () {

                }
            },
            disabledButtons: ['config', 'export', 'import', 'delete'],
        },
        gridCfg: {
            store: Ext.create("CGP.compose.dspagetemplatequickcreate.store.Store"),
            frame: false,
            columnDefaults: {
                autoSizeColumn: true
            },
            deleteAction: false,
            editAction: false,
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                },
                {
                    text: i18n.getKey('创建人'),
                    dataIndex: 'creator',
                },
                {
                    text: i18n.getKey('创建日期'),
                    dataIndex: 'createdDate',
                    width: 150,
                    renderer: function (value, metadata, record) {
                        metadata.style = "color: gray";
                        value = Ext.Date.format(value, 'Y/m/d H:i');
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return '<div style="white-space:normal;">' + value + '</div>';
                    }
                },
                {
                    text: i18n.getKey('类型'),
                    dataIndex: 'type',
                    renderer: function (value, metadata, record) {
                        if (value == 'IMPRESSION') {
                            return '大版SVG';
                        } else if (value == 'PAGE') {
                            return '小版PDF';
                        }
                    }
                },
                {
                    xtype:'auto_bread_word_column',
                    text: i18n.getKey('描述'),
                    dataIndex: 'description',
                    width: 250
                },
                {
                    xtype: 'atagcolumn',
                    flex: 1,
                    text: i18n.getKey('详情'),
                    dataIndex: '_id',
                    getDisplayName: function () {
                        return '<a href="#" class="atag_display">查看</a>';
                    },
                    clickHandler: function (value, metaData, record) {
                        JSOpen({
                            id: 'detail',
                            url: path + "partials/compose/dspagetemplatequickcreate/detail.html" +
                                "?id=" + value,
                            title: i18n.getKey('快速新建详情'),
                            refresh: true
                        });
                    }
                },
            ]
        },
        // 搜索框
        filterCfg: {
            defaults: {
                isLike: false
            },
            items: [
                {
                    name: '_id',
                    xtype: 'numberfield',
                    hideTrigger: true,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    xtype: 'textfield',
                    name: 'createdBy',
                    isLike: false,
                    fieldLabel: i18n.getKey('创建人'),
                    itemId: 'createdBy'
                },
                {
                    xtype: 'daterange',
                    name: 'createdDate',
                    width: 350,
                    fieldLabel: i18n.getKey('创建日期'),
                    itemId: 'createdDate'
                }, {
                    xtype: 'combo',
                    name: 'type',
                    fieldLabel: i18n.getKey('类型'),
                    itemId: 'type',
                    valueField: 'value',
                    displayField: 'display',
                    editable: false,
                    haveReset: true,
                    store: {
                        xtype: 'store',
                        fields: [
                            'value', 'display'
                        ],
                        data: [
                            {
                                value: 'IMPRESSION',
                                display: '大版SVG'
                            }, {
                                value: 'PAGE',
                                display: '小版PDF'
                            }
                        ]
                    }
                },
                {
                    xtype: 'textfield',
                    name: 'description',
                    isLike: true,
                    fieldLabel: i18n.getKey('描述'),
                    itemId: 'description'
                }
            ]
        }

    });
});
