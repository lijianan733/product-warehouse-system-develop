Ext.Loader.syncRequire([
    "CGP.compose.dssheettemplateconfig.model.SheetTemplateConfig",
    "CGP.common.field.TemplateUpload"
]);
Ext.define('CGP.compose.dssheettemplateconfig.view.Information', {
    extend: 'Ext.form.Panel',
    layout: {
        type: 'table',
        columns: 1
    },
    itemId: 'information',
    bodyStyle: 'padding:10px',
    autoScroll: true,
    fieldDefaults: {
        labelAlign: 'right',
        width: 380,
        labelWidth: 120,
        msgTarget: 'side',
        validateOnChange: false,
        plugins: [
            {
                ptype: 'uxvalidation'
            }
        ]
    },

    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('information');

        var id = JSGetQueryString('id');
        var controller = Ext.create('CGP.compose.dssheettemplateconfig.controller.Controller');
        var dataSourceStore = Ext.create('CGP.compose.dsdatasource.store.DsdataSource');
        var placeholders = Ext.create('CGP.compose.dssheettemplateconfig.view.placeholders');
        var impPlaceholders = Ext.create('CGP.compose.dssheettemplateconfig.view.impplaceholders', {
            name: 'impressionPlaceholders',
            fieldLabel: i18n.getKey('impression') + i18n.getKey('placeholders'),
            itemId: 'impPlaceholders',
            hidden: true,
            disabled: true
        });
        var impPlaceholdersV2 = Ext.create('CGP.compose.dssheettemplateconfig.view.PlaceHolderComposingV2', {
            name: 'impressionPlaceholders',
            fieldLabel: i18n.getKey('impression') + i18n.getKey('placeholders'),
            itemId: 'impPlaceholdersV2',
            pageType: 'dssheettemplateconfig'
        });
        me.items = [
//            {
//                name: '_id',
//                itemId: 'id',
//                readOnly: true,
//                fieldLabel: i18n.getKey('id'),
//                xtype: 'numberfield',
//                hidden: Ext.isEmpty(id),
//                fieldStyle: 'background-color:silver'
//            },
            {
                name: 'productType',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('productType'),
                itemId: 'productType',
                hideMode: 'offsets',
                allowBlank: false
            },
            {
                name: 'sheetType',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('sheetType'),
                itemId: 'sheetType',
                allowBlank: false
            },
            {
                name: 'index',
                xtype: 'numberfield',
                fieldLabel: i18n.getKey('index'),
                itemId: 'index',
                allowBlank: false
            },
//            {
//                name: 'dataSourceId',
//                xtype: 'numberfield',
//                fieldLabel: i18n.getKey('dataSourceId'),
//                itemId: 'dataSourceId',
//                width: 350
//            },
            {
                name: "dataSourceId",
                id: 'dataSourceId',
                fieldLabel: i18n.getKey('dataSourceId'),
                itemId: 'dataSourceId',
                xtype: 'singlegridcombo',
                displayField: '_id',
                valueField: '_id',
                editable: false,
                listeners: {
                    render: function (comp) {
                        if (!Ext.isEmpty(me.record)) {
                            comp.setSingleValue(me.record.get('DsdataSource')['_id'])
                        }
                    }
                },
                store: dataSourceStore,
                matchFieldWidth: false,
                multiSelect: false,
                autoScroll: true,
                gridCfg: {
                    store: dataSourceStore,
                    height: 300,
                    width: 600,
                    autoScroll: true,
                    //hideHeaders : true,
                    columns: [
                        {
                            text: i18n.getKey('id'),
                            width: 80,
                            dataIndex: '_id',
                            renderer: function (value, metaData) {
                                metaData.tdAttr = 'data-qtip="' + "<div>" + value + "</div>" + '"';
                                return value;
                            }
                        },
                        {
                            text: i18n.getKey('type'),
                            width: 180,
                            dataIndex: 'type'
                        },
                        {
                            text: i18n.getKey('version'),
                            width: 100,
                            dataIndex: 'version'
                        },
                        {
                            text: i18n.getKey('description'),
                            width: 220,
                            dataIndex: 'description',
                            renderer: function (value, metaData, record, rowIndex) {
                                metaData.tdAttr = 'data-qtip="' + "<div>" + value + "</div>" + '"';
                                return value
                            }
                        }
                    ],
                    tbar: {
                        layout: {
                            type: 'column'
                        },
                        defaults: {
                            width: 170,
                            isLike: false,
                            padding: 2
                        },
                        items: [
                            {
                                xtype: 'numberfield',
                                fieldLabel: i18n.getKey('id'),
                                name: '_id',
                                isLike: false,
                                labelWidth: 40
                            },
                            {
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('type'),
                                name: 'type',
                                labelWidth: 40
                            },
                            {
                                xtype: 'button',
                                text: i18n.getKey('search'),
                                handler: controller.searchGridCombo,
                                width: 80
                            },
                            {
                                xtype: 'button',
                                text: i18n.getKey('clear'),
                                handler: controller.clearParams,
                                width: 80
                            }
                        ]
                    },
                    bbar: Ext.create('Ext.PagingToolbar', {
                        store: dataSourceStore,
                        displayInfo: true, // 是否 ? 示， 分 ? 信息
                        displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                        emptyMsg: i18n.getKey('noData')
                    })
                }
            },

            {
                name: 'strategy',
                xtype: 'combobox',
                displayField: 'strategy',
                valueField: 'strategy',
                store: new Ext.data.Store({
                    fields: ['strategy'],
                    data: [
                        {
                            strategy: 'manyToOne'
                        },
                        {
                            strategy: 'fromFileService'
                        }
                    ]
                }),
                fieldLabel: i18n.getKey('strategy'),
                itemId: 'strategy',
                allowBlank: false
            },
            {
                name: 'templateFileName',
                xtype: 'templatefield',
                fieldLabel: i18n.getKey('templateFileName'),
                itemId: 'templateFileName',
                allowBlank: false,
                url: adminPath + 'api/dynamicsize/file/upload?type=',
                useType: 'SHEET_TEMPLATE',
                allowFileType: ['.svg', '.pdf'],
                downloadUrl: adminPath + 'api/dynamicsize/file/download?type=SHEET_TEMPLATE&fileName=',
            },
            {
                name: 'fileNameSuffix',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('fileNameSuffix'),
                itemId: 'fileNameSuffix'
            },
            {
                name: 'textTemplateFileName',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('textTemplateFileName'),
                itemId: 'textTemplateFileName'
            },
            {
                xtype: 'combo',
                name: 'placeholderType',
                fieldLabel: i18n.getKey('impression') + i18n.getKey('placeholders') + i18n.getKey('type'),
                displayField: 'displayName',
                valueField: 'value',
                value: 'ElementById',
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: [
                        {"value": "ElementByType", "displayName": i18n.getKey('ElementByType')},
                        {"value": "ElementById", "displayName": i18n.getKey('ElementById')}
                    ]
                }),
                queryMode: 'local',
                listeners: {
                    change: function (el, newValue, oldValue) {
                        var parentComp = el.ownerCt;
                        parentComp.switchShow(newValue == 'ElementById')
                    }
                }
            },
            impPlaceholdersV2,
            impPlaceholders,
            placeholders,
            {
                name: 'description',
                xtype: 'textareafield',
                fieldLabel: i18n.getKey('description'),
                itemId: 'description',
                cols: 10,
                width: 1025
            },
            {
                name: 'condition',
                xtype: 'textareafield',
                fieldLabel: i18n.getKey('condition'),
                itemId: 'condition',
                cols: 5,
                width: 1025,
                allowBlank: false
            }
        ];

        me.callParent(arguments);

    },
    validateForm: function () {
        var me = this;
        if (!me.isValid()) {
            Ext.Msg.alert('WARN', 'Requeied infomation must not be blank!');

            // throw new Error('Requeied infomation must not be blank!');
        }
    },
    switchShow: function (isV2) {
        var me = this;
        var impPlaceholders = me.getComponent('impPlaceholders');
        var impPlaceholdersV2 = me.getComponent('impPlaceholdersV2');
        if (isV2) {
            impPlaceholdersV2.enable();
            impPlaceholdersV2.show();
            impPlaceholders.hide();
            impPlaceholders.disable();
        } else {
            impPlaceholders.enable();
            impPlaceholders.show();
            impPlaceholdersV2.hide();
            impPlaceholdersV2.disable();
        }
    },
    getValue: function () {
        var me = this;
        me.validateForm();
        var items = me.items.items;
        var data = {};
        Ext.Array.each(items, function (item) {
            if (!item.hidden) {
                if (item.xtype == 'gridfield' ||
                    item.itemId == 'impPlaceholders' ||
                    item.itemId == 'impPlaceholdersV2' ||
                    item.itemId == 'placeholders') {
                    data[item.name] = me.getGridValue(item);
                } else if (item.xtype == 'singlegridcombo') {
                    data[item.name] = item.getSingleValue();
                } else {
                    data[item.name] = item.getValue();
                }

            }
        });

        return data;
    },
    getGridValue: function (item) {
        var me = item;
        var value = [];
        me._grid.getStore().each(function (record) {
            if (me.valueType == "id") {
                value.push(record.get("id"));
            } else {
                //
                if (record.data.attributes && !Ext.isArray(record.data.attributes)) {
                    record.data.attributes = record.data.attributes.split(",");
                }
                value.push(record.data);
            }
        });

        return value;
    },
    refreshData: function (data) {
        var me = this, isV2 = true;
        var items = me.items.items;
        if (data['impressionPlaceholders'] && data?.impressionPlaceholders?.[0]?.contentType) {
            isV2 = false;
        }
        me.switchShow(isV2);
        Ext.Array.each(items, function (item) {
            if (item.name == 'placeholderType') {
                var value = 'ElementById';
                if (data['impressionPlaceholders'] && data['impressionPlaceholders'][0] && data['impressionPlaceholders'][0]['contentType'])
                    value = 'ElementByType';
                item.setValue(value);
                item.disable();
            } else if (item.xtype == 'gridfield' ||
                item.itemId == 'impPlaceholders' ||
                item.itemId == 'impPlaceholdersV2' ||
                item.itemId == 'placeholders') {
                if (!item.hidden)
                    item.setSubmitValue(data[item.name])
            } else if (item.xtype == 'singlegridcombo') {
                if (data[item.name]) {
                    item.setSingleValue(data[item.name]);
                }
            } else {
                item.setValue(data[item.name]);
            }
        })
    }
});