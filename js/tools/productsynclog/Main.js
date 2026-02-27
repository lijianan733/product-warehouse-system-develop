/**
 * @Description:产品同步的历史记录
 * @author nan
 * @date 2024/6/25
 */
Ext.Loader.syncRequire([
    'CGP.common.field.ProductGridCombo',
    'CGP.customer.store.CustomerStore',
    'CGP.tools.productsynclog.store.ProductSyncLogStore'
])
Ext.onReady(function () {
    var CustomerStore = Ext.create('CGP.customer.store.CustomerStore', {
        model: null,
        fields: [
            {
                name: 'id',
                type: 'string',
                useNull: true
            }, {
                name: 'firstName',
                type: 'string'
            }, {
                name: 'lastName',
                type: 'string'
            }, {
                name: 'email',
                type: 'string'
            }
        ]
    });
    var status = [{
        value: 'waiting',
        display: '等待中'
    }, {
        value: 'syncing',
        display: '同步中'
    }, {
        value: 'verifying',
        display: '检查中'
    }, {
        value: 'success',
        display: '同步成功'
    }, {
        value: 'failure',
        display: '同步失败'
    }, {
        value: 'removing',
        display: '清除冗余数据中'
    }];
    var env = [
        {name: '开发测试', value: 'dev'},
        {name: '内部测试', value: 'test'},
        {name: '功能测试', value: 'feat_test'},
        {name: '微软云', value: 'azure_prod'},
        //.cn  cn_dev, cn_test, cn_prod
        {name: '开发测试.cn', value: 'cn_dev'},
        {name: '内部测试.cn', value: 'cn_test'},
        {name: '微软云.cn', value: 'cn_prod'}
    ];
    window.showProduct = function (productId) {
        JSOpen({
            id: 'productpage',
            url: path + 'partials/product/product.html?id=' + productId,
            title: i18n.getKey('product'),
            refresh: true
        });
    };
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('产品同步记录'),
        gridCfg: {
            store: Ext.create("CGP.tools.productsynclog.store.ProductSyncLogStore"),
            editAction: false,
            deleteAction: false,
            tbar: {
                disabledButtons: ['delete', 'read', 'clear', 'sepQuery', 'create'],
            },
            columns: [
                {
                    dataIndex: '_id',
                    text: 'id'
                },
                {
                    xtype: "uxarraycolumnv2",
                    dataIndex: 'productDTOs',
                    text: '产品',
                    width: 350,
                    renderer: function (value) {
                        return value.name + `(<a href="#" style="color: blue;" onclick="window.showProduct(${value.id})">` + value.id + '</a>)'
                    }
                },
                {
                    dataIndex: 'targetEnv',
                    text: '目标环境',
                    renderer: function (value, metadata, record) {
                        var record = env.filter(function (item) {
                            return item.value == value;
                        });
                        return record[0]?.name;
                    }
                },
                {
                    xtype: 'atagcolumn',
                    dataIndex: 'status',
                    text: '状态',
                    width: 250,
                    getDisplayName: function (value, metaData, record) {
                        var str = null;
                        var record = status.filter(function (item) {
                            return item.value == value;
                        });
                        str = record[0]?.display;
                        if (value == 'failure') {
                            str += '  <a href="#" style="color: blue;">查看报错信息</a>';
                        }
                        return str;
                    },
                    clickHandler: function (value, metaData, record, rowIndex, colIndex, store, view) {
                        var info = {
                            'failureDesc': record.get('failureDesc'),
                            'stackTraceDesc': record.get('stackTraceDesc')
                        };
                        JSShowJsonData(info, '报错信息');
                    }
                },
                {
                    xtype: 'auto_bread_word_column',
                    width: 250,
                    dataIndex: 'remark',
                    text: '备注'
                },
                {
                    dataIndex: 'userDTO',
                    text: '同步人',
                    width: 200,
                    renderer: function (value, metadata, record) {
                        var data = [
                            {
                                title: 'id',
                                value: value.id,
                            }, {
                                title: 'email',
                                value: value.email
                            }, {
                                title: '姓名',
                                value: value.lastName + value.firstName
                            }
                        ];
                        return JSCreateHTMLTable(data);
                    }
                },
                {
                    dataIndex: 'createdDate',
                    text: '日期',
                    flex: 1,
                    minWidth: 150,
                    renderer: function (value, metadata, record) {
                        metadata.style = "color: gray";
                        value = Ext.Date.format(value, 'Y/m/d H:i');
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return '<div style="white-space:normal;">' + value + '</div>';
                    }
                }
            ]
        },
        filterCfg: {
            items: [
                {
                    xtype: 'textfield',
                    fieldLabel: 'id',
                    name: '_id',
                    itemId: 'id',
                    isLike: false,
                },
                {
                    xtype: 'productgridcombo',
                    fieldLabel: '产品',
                    name: 'productIds',
                    itemId: 'productIds',
                    productType: null
                },
                {
                    xtype: 'gridcombo',
                    fieldLabel: '用户',
                    name: 'createdBy',
                    itemId: 'createdBy',
                    editable: false,
                    displayField: 'email',
                    valueField: 'id',
                    store: CustomerStore,
                    filterCfg: {
                        minHeight: 80,
                        layout: {
                            type: 'column',
                            columns: 2
                        },
                        items: [
                            {
                                name: 'id',
                                xtype: 'numberfield',
                                hideTrigger: true,
                                allowDecimals: false,
                                fieldLabel: i18n.getKey('id'),
                                itemId: 'id'
                            },
                            {
                                id: 'firstNameSearchField',
                                name: 'firstName',
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('firstName'),
                                itemId: 'firstName'
                            },
                            {
                                id: 'lastNameSearchField',
                                name: 'lastName',
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('lastName'),
                                itemId: 'lastName'
                            },
                            {
                                id: 'emailSearchField',
                                name: 'emailAddress',
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('email'),
                                itemId: 'email'
                            },
                            {
                                xtype: 'numberfield',
                                name: 'role',
                                hidden: true,
                                itemId: 'roleCombo',
                                value: 25365244
                            },
                            {
                                xtype: 'numberfield',
                                name: 'website',
                                hidden: true,
                                itemId: 'website',
                                value: 5
                            },
                        ]
                    },
                    matchFieldWidth: false,
                    gridCfg: {
                        height: 400,
                        width: 600,
                        columns: [
                            {
                                text: i18n.getKey('id'),
                                dataIndex: 'id',
                                itemId: 'id'
                            },
                            {
                                text: i18n.getKey('firstName'),
                                dataIndex: 'firstName'
                            },
                            {
                                text: i18n.getKey('lastName'),
                                dataIndex: 'lastName'
                            },
                            {
                                text: i18n.getKey('email'),
                                dataIndex: 'email',
                                flex: 1
                            },
                        ],
                        bbar: {
                            xtype: 'pagingtoolbar',
                            store: CustomerStore
                        }
                    },
                },
                //waiting, syncing, verifying, success, failure, removing
                {
                    xtype: 'combo',
                    name: 'status',
                    itemId: 'status',
                    fieldLabel: '状态',
                    editable: false,
                    valueField: 'value',
                    displayField: 'display',
                    store: {
                        xtype: 'store',
                        fields: [
                            'value', 'display'
                        ],
                        data: status
                    }
                },
                {
                    xtype: 'combo',
                    fieldLabel: '目标环境',
                    valueField: 'value',
                    displayField: 'name',
                    editable: false,
                    name: 'targetEnv',
                    itemId: 'targetEnv',
                    store: {
                        xtype: 'store',
                        fields: [
                            'value', 'name'
                        ],
                        data: env
                    }
                },
                {
                    xtype: 'datefield',
                    fieldLabel: '日期',
                    name: 'createdDate',
                    itemId: 'createdDate',
                    format: 'Y/m/d',
                    scope: true,
                    style: 'margin-right:50px; margin-top : 0px;',
                }
            ]
        }
    });
})
