/**
 * @author xiu
 * @date 2024/5/10
 */
Ext.define('CGP.product.view.productconfig.productmockupconfig.view.CreateMockUpTestPanel', {
    extend: 'Ext.Viewport',
    alias: 'widget.create_mockup_test',
    title: i18n.getKey('测试mockup配置'),
    width: 450,
    modal: true,
    layout: 'fit',
    productId: null,
    storeData: null,
    propertyModelId: null,
    productConfigMockupId: null,
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'tabpanel',
                layout: 'fit',
                items: [
                    {
                        xtype: 'panel',
                        title: i18n.getKey('执行生效'),
                        items: [
                            {
                                xtype: 'grid',
                                itemId: 'configGrid',
                                maxHeight: 500,
                                store: {
                                    fields: [
                                        'name',
                                        'outputFormat',
                                        '_id',
                                        {
                                            name: 'isValid',
                                            type: 'boolean'
                                        },
                                        'templateCode',
                                        'expressionError',
                                        'productConfigMockupId',
                                        'sortOrder',
                                        'previewUrl',
                                        {
                                            name: 'group',
                                            type: 'string',
                                            convert: function (value, record) {
                                                var isValid = record.get('isValid'),
                                                    expressionError = record.get('expressionError'),
                                                    isValidGather = {
                                                        true: function () {
                                                            return '生效';
                                                        },
                                                        false: function () {
                                                            return expressionError ? '表达式出错' : '不生效'
                                                        }
                                                    }

                                                return isValidGather[isValid]();
                                            }
                                        }
                                    ],
                                    proxy: {
                                        type: 'memory',
                                        data: me.storeData
                                    },
                                },
                                columns: [
                                    {
                                        xtype: 'rownumberer',
                                        tdCls: 'vertical-middle',
                                        width: 45
                                    },
                                    {
                                        xtype: 'componentcolumn',
                                        text: i18n.getKey('执行是否生效'),
                                        dataIndex: 'isValid',
                                        renderer: function (value, m, record) {
                                            var grouping = record.get('group'),
                                                statusText = {
                                                    true: {
                                                        color: 'green',
                                                        text: '生效'
                                                    },
                                                    false: {
                                                        color: 'red',
                                                        text: grouping
                                                    },
                                                },
                                                statusValue = statusText[value],
                                                errorMsg = record.get('expressionError');

                                            return {
                                                xtype: 'fieldcontainer',
                                                layout: 'hbox',
                                                items: [
                                                    {
                                                        xtype: 'displayfield',
                                                        value: JSCreateFont(statusValue['color'], true, statusValue['text'])
                                                    },
                                                    {
                                                        xtype: 'button',
                                                        componentCls: "btnOnlyIcon",
                                                        hidden: value,
                                                        iconCls: 'icon_errorInfo', //your iconCls here
                                                        tooltip: errorMsg || '执行条件未生效!'
                                                    }
                                                ]
                                            }
                                        }
                                    },
                                    {
                                        xtype: 'imagecolumn',
                                        dataIndex: 'previewUrl',
                                        width: 100,
                                        text: i18n.getKey('预览图'),
                                        buildUrl: function (value, metadata, record) {
                                            return imageServer + controller.extractFileName(value);
                                        },
                                        buildPreUrl: function (value, metadata, record) {
                                            return imageServer + controller.extractFileName(value);
                                        },
                                        buildTitle: function (value, metadata, record) {
                                            var imageName = record.get('name');
                                            return i18n.getKey('查看') + ` < ${imageName} > ` + i18n.getKey('预览图');
                                        },
                                    },
                                    {
                                        dataIndex: 'templateCode',
                                        width: 150,
                                        text: i18n.getKey('templateCode'),
                                    },
                                    {
                                        dataIndex: 'name',
                                        width: 100,
                                        text: i18n.getKey('name'),
                                    },
                                    {
                                        dataIndex: 'outputFormat',
                                        width: 120,
                                        text: i18n.getKey('outputFormat'),
                                    },
                                    {
                                        dataIndex: 'sortOrder',
                                        flex: 1,
                                        text: i18n.getKey('sortOrder'),
                                    },
                                ],
                            }
                        ]
                    },
                    {
                        xtype: 'panel',
                        title: i18n.getKey('执行不生效'),
                        items: [
                            {
                                xtype: 'grid',
                                itemId: 'configGrid',
                                maxHeight: 500,
                                store: {
                                    fields: [
                                        'name',
                                        'outputFormat',
                                        '_id',
                                        {
                                            name: 'isValid',
                                            type: 'boolean'
                                        },
                                        'templateCode',
                                        'expressionError',
                                        'productConfigMockupId',
                                        'sortOrder',
                                        'previewUrl',
                                        {
                                            name: 'group',
                                            type: 'string',
                                            convert: function (value, record) {
                                                var isValid = record.get('isValid'),
                                                    expressionError = record.get('expressionError'),
                                                    isValidGather = {
                                                        true: function () {
                                                            return '生效';
                                                        },
                                                        false: function () {
                                                            return expressionError ? '表达式出错' : '不生效'
                                                        }
                                                    }

                                                return isValidGather[isValid]();
                                            }
                                        }
                                    ],
                                    proxy: {
                                        type: 'memory',
                                        data: me.storeData
                                    },
                                },
                                columns: [
                                    {
                                        xtype: 'rownumberer',
                                        tdCls: 'vertical-middle',
                                        width: 45
                                    },
                                    {
                                        xtype: 'componentcolumn',
                                        text: i18n.getKey('执行是否生效'),
                                        dataIndex: 'isValid',
                                        renderer: function (value, m, record) {
                                            var grouping = record.get('group'),
                                                statusText = {
                                                    true: {
                                                        color: 'green',
                                                        text: '生效'
                                                    },
                                                    false: {
                                                        color: 'red',
                                                        text: grouping
                                                    },
                                                },
                                                statusValue = statusText[value],
                                                errorMsg = record.get('expressionError');

                                            return {
                                                xtype: 'fieldcontainer',
                                                layout: 'hbox',
                                                items: [
                                                    {
                                                        xtype: 'displayfield',
                                                        value: JSCreateFont(statusValue['color'], true, statusValue['text'])
                                                    },
                                                    {
                                                        xtype: 'button',
                                                        componentCls: "btnOnlyIcon",
                                                        hidden: value,
                                                        iconCls: 'icon_errorInfo', //your iconCls here
                                                        tooltip: errorMsg || '执行条件未生效!'
                                                    }
                                                ]
                                            }
                                        }
                                    },
                                    {
                                        xtype: 'imagecolumn',
                                        dataIndex: 'previewUrl',
                                        width: 100,
                                        text: i18n.getKey('预览图'),
                                        buildUrl: function (value, metadata, record) {
                                            return imageServer + controller.extractFileName(value);
                                        },
                                        buildPreUrl: function (value, metadata, record) {
                                            return imageServer + controller.extractFileName(value);
                                        },
                                        buildTitle: function (value, metadata, record) {
                                            var imageName = record.get('name');
                                            return i18n.getKey('查看') + ` < ${imageName} > ` + i18n.getKey('预览图');
                                        },
                                    },
                                    {
                                        dataIndex: 'templateCode',
                                        width: 150,
                                        text: i18n.getKey('templateCode'),
                                    },
                                    {
                                        dataIndex: 'name',
                                        width: 100,
                                        text: i18n.getKey('name'),
                                    },
                                    {
                                        dataIndex: 'outputFormat',
                                        width: 120,
                                        text: i18n.getKey('outputFormat'),
                                    },
                                    {
                                        dataIndex: 'sortOrder',
                                        flex: 1,
                                        text: i18n.getKey('sortOrder'),
                                    },
                                ],
                            }
                        ]
                    },
                    {
                        xtype: 'panel',
                        title: i18n.getKey('表达式出错'),
                        items: [
                            {
                                xtype: 'grid',
                                itemId: 'configGrid',
                                maxHeight: 500,
                                store: {
                                    fields: [
                                        'name',
                                        'outputFormat',
                                        '_id',
                                        {
                                            name: 'isValid',
                                            type: 'boolean'
                                        },
                                        'templateCode',
                                        'expressionError',
                                        'productConfigMockupId',
                                        'sortOrder',
                                        'previewUrl',
                                        {
                                            name: 'group',
                                            type: 'string',
                                            convert: function (value, record) {
                                                var isValid = record.get('isValid'),
                                                    expressionError = record.get('expressionError'),
                                                    isValidGather = {
                                                        true: function () {
                                                            return '生效';
                                                        },
                                                        false: function () {
                                                            return expressionError ? '表达式出错' : '不生效'
                                                        }
                                                    }

                                                return isValidGather[isValid]();
                                            }
                                        }
                                    ],
                                    proxy: {
                                        type: 'memory',
                                        data: me.storeData
                                    },
                                },
                                columns: [
                                    {
                                        xtype: 'rownumberer',
                                        tdCls: 'vertical-middle',
                                        width: 45
                                    },
                                    {
                                        xtype: 'componentcolumn',
                                        text: i18n.getKey('执行是否生效'),
                                        dataIndex: 'isValid',
                                        renderer: function (value, m, record) {
                                            var grouping = record.get('group'),
                                                statusText = {
                                                    true: {
                                                        color: 'green',
                                                        text: '生效'
                                                    },
                                                    false: {
                                                        color: 'red',
                                                        text: grouping
                                                    },
                                                },
                                                statusValue = statusText[value],
                                                errorMsg = record.get('expressionError');

                                            return {
                                                xtype: 'fieldcontainer',
                                                layout: 'hbox',
                                                items: [
                                                    {
                                                        xtype: 'displayfield',
                                                        value: JSCreateFont(statusValue['color'], true, statusValue['text'])
                                                    },
                                                    {
                                                        xtype: 'button',
                                                        componentCls: "btnOnlyIcon",
                                                        hidden: value,
                                                        iconCls: 'icon_errorInfo', //your iconCls here
                                                        tooltip: errorMsg || '执行条件未生效!'
                                                    }
                                                ]
                                            }
                                        }
                                    },
                                    {
                                        xtype: 'imagecolumn',
                                        dataIndex: 'previewUrl',
                                        width: 100,
                                        text: i18n.getKey('预览图'),
                                        buildUrl: function (value, metadata, record) {
                                            return imageServer + controller.extractFileName(value);
                                        },
                                        buildPreUrl: function (value, metadata, record) {
                                            return imageServer + controller.extractFileName(value);
                                        },
                                        buildTitle: function (value, metadata, record) {
                                            var imageName = record.get('name');
                                            return i18n.getKey('查看') + ` < ${imageName} > ` + i18n.getKey('预览图');
                                        },
                                    },
                                    {
                                        dataIndex: 'templateCode',
                                        width: 150,
                                        text: i18n.getKey('templateCode'),
                                    },
                                    {
                                        dataIndex: 'name',
                                        width: 100,
                                        text: i18n.getKey('name'),
                                    },
                                    {
                                        dataIndex: 'outputFormat',
                                        width: 120,
                                        text: i18n.getKey('outputFormat'),
                                    },
                                    {
                                        dataIndex: 'sortOrder',
                                        flex: 1,
                                        text: i18n.getKey('sortOrder'),
                                    },
                                ],
                            }
                        ]
                    }
                ]
            }
        ]
        me.callParent(arguments);
    }
})