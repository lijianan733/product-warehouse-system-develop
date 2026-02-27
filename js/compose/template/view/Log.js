/**
 * Created by admin on 2019/4/10.
 */
Ext.onReady(function () {
    var buildUrl = function (record) {
        var templateType = record.get('templateType');
        var fileName = record.get('fileName');
        var fileType = record.get('format');
        if (fileType == 'pdf') {
            return '';

        } else {
            var dir = '';
            if (templateType == 'PAGE') {
                dir = 'page';
            } else if (templateType == 'IMPRESSION') {
                dir = 'impression';
            } else if (templateType == 'TEXT') {
                dir = 'text';
            } else if (templateType == 'DESCRIPTION_PAGE') {
                dir = 'description_page';
            } else if (templateType == 'SHEET_TEMPLATE') {
                dir = 'SHEET_TEMPLATE';
            }
            var origin = window.location.origin || 'https://dev-sz-qpson-nginx.qppdev.com';
            var url = `${origin}/file/static/composingv2/template/${dir}/${fileName}`;
            return url;
        }
    };
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('template'),
        block: 'compose/templateLog',
        editPage: 'upload.html',
        //权限控制
        //accessControl: true,
        tbarCfg: {
            btnCreate: {
                disabled: true
            },
            btnDelete: {
                disabled: true
            }
        },

        gridCfg: {
            store: Ext.create("CGP.compose.template.store.Template"),
            frame: false,
            columnDefaults: {
                autoSizeColumn: true
            },
            editAction: false,
            deleteAction: false,
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    xtype: 'gridcolumn',
                    itemId: '_id',
                    sortable: true
                },
                {
                    xtype: 'atagcolumn',
                    text: i18n.getKey('操作'),
                    dataIndex: '_id',
                    getDisplayName: function () {
                        return '<a href="#" style="color: blue">下载</a>'
                    },//自定义显示的内容的方法
                    clickHandler: function (value, metaData, record) {
                        var url = buildUrl(record);
                        JSDownload(url, record.get('fileName'));
                    },

                },
                {
                    text: i18n.getKey('fileName'),
                    dataIndex: 'fileName',
                    xtype: 'gridcolumn',
                    itemId: 'fileName',
                    width: 300,
                    sortable: true
                },
                {
                    text: i18n.getKey('format'),
                    dataIndex: 'format',
                    xtype: 'gridcolumn',
                    itemId: 'format',
                    width: 120,
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        var val = value.toString();
                        metadata.tdAttr = 'data-qtip="' + val + '"';
                        return val;
                    }
                },
                {
                    text: i18n.getKey('md5'),
                    dataIndex: 'md5',
                    xtype: 'gridcolumn',
                    itemId: 'md5',
                    width: 120,
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('templateType'),
                    dataIndex: 'templateType',
                    xtype: 'gridcolumn',
                    itemId: 'templateType',
                    width: 120,
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('updatePerson'),
                    dataIndex: 'createdBy',
                    xtype: 'gridcolumn',
                    itemId: 'createdBy',
                    width: 120,
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('upload') + i18n.getKey('date'),
                    dataIndex: 'modifiedDate',
                    xtype: 'gridcolumn',
                    itemId: 'modifiedDate',
                    width: 120,
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        if (Ext.isEmpty(value)) {
                            return
                        }
                        value = Ext.Date.format(value, 'Y/m/d H:i');
                        metadata.style = 'color:gray';
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return '<div style="white-space:normal;">' + value + '</div>'
                    }
                },
                {
                    xtype: 'imagecolumn',
                    dataIndex: 'fileName',
                    width: 100,
                    buildUrl: function (value, metadata, record) {
                        return buildUrl(record);
                    },
                    buildPreUrl: function (value, metadata, record) {
                        return buildUrl(record);
                    },
                    buildTitle: function (value, metadata, record) {
                        return i18n.getKey('image');
                    },
                }
            ]
        },
        // 搜索框
        filterCfg: {
            height: 120,
            defaults: {
                isLike: false
            },
            items: [
                {
                    id: 'idSearchField',
                    name: '_id',
                    xtype: 'numberfield',
                    listeners: {
                        render: function (comp) {
                            var pageContentSchemaId = JSGetQueryString('dataSourceId');
                            if (pageContentSchemaId) {
                                comp.setValue(pageContentSchemaId);
                            }
                        }
                    },
                    hideTrigger: true,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {

                    xtype: 'textfield',
                    itemId: 'fileName',
                    name: 'fileName',
                    fieldLabel: i18n.getKey('fileName')
                },
                {
                    name: 'templateType',
                    xtype: 'combo',
                    fieldLabel: i18n.getKey('type'),
                    itemId: 'templateType',
                    store: Ext.create('Ext.data.Store', {
                        fields: ['value', 'displayName'],
                        data: [
                            {"value": "PAGE", "displayName": 'page'},
                            {"value": "IMPRESSION", "displayName": 'impression'},
                            {"value": "TEXT", "displayName": 'text'},
                            {"value": "DESCRIPTION_PAGE", "displayName": 'descriptionPage'},
                            {"value": "", "displayName": i18n.getKey('allType')}
                        ]
                    }),
                    queryMode: 'local',
                    displayField: 'displayName',
                    valueField: 'value',
                    value: ""
                }
                // {
                //
                //     xtype: 'textfield',
                //     itemId: 'type',
                //     name: 'type',
                //     fieldLabel: i18n.getKey('type')
                // }
            ]
        }
    });
});
