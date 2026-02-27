/**
 * @Description:
 * @author nan
 * @date 2024/7/31
 */
Ext.Loader.syncRequire([
    'CGP.common.field.TemplateUpload',
    'CGP.compose.dssheettemplateconfig.view.PlaceHolderComposingV2',
    'CGP.compose.dssheettemplateconfig.view.placeholders',
])
Ext.define("CGP.compose.dspagetemplatequickcreate.view.SheetFieldset", {
    extend: 'CGP.compose.dspagetemplatequickcreate.view.SupFieldset',
    alias: 'widget.sheet_fieldset',
    layout: 'auto',
    defaults: {
        flex: 1,
        collapsible: true,
        getErrors: function () {
            return '该配置必须完备';
        },
    },
    initComponent: function () {
        var me = this;
        var dataSourceStore = Ext.create('CGP.compose.dsdatasource.store.DsdataSource');
        me.items = [
            {
                xtype: 'uxfieldset',
                name: 'sheetTemplate',
                itemId: 'sheetTemplate',
                title: JSCreateFont('green', true, '大版配置', 14),
                defaults: {
                    width: 450,
                },
                items: [
                    {
                        xtype: 'textfield',
                        name: 'productType',
                        fieldLabel: i18n.getKey('productType'),
                        itemId: 'productType',
                        allowBlank: false
                    },
                    {
                        xtype: 'textareafield',
                        name: 'description',
                        fieldLabel: i18n.getKey('description'),
                        itemId: 'description',
                    },
                    {
                        xtype: 'singlegridcombo',
                        name: "dataSourceId",
                        fieldLabel: i18n.getKey('dataSourceId'),
                        itemId: 'dataSourceId',
                        displayField: '_id',
                        valueField: '_id',
                        editable: false,
                        store: dataSourceStore,
                        matchFieldWidth: false,
                        multiSelect: false,
                        autoScroll: true,
                        filterCfg: {
                            height: 70,
                            layout: {
                                type: 'column',
                                columns: 2
                            },
                            defaults: {
                                labelAlign: 'right',
                                layout: 'anchor',
                                style: 'margin-right:20px; margin-top : 5px;',
                                labelWidth: 50,
                                width: 250,
                            },
                            items: [
                                {
                                    xtype: 'numberfield',
                                    fieldLabel: i18n.getKey('id'),
                                    name: '_id',
                                    isLike: false,
                                    labelWidth: 40,
                                    itemId: 'id',
                                },
                                {
                                    xtype: 'combobox',
                                    name: 'type',
                                    editable: false,
                                    displayField: 'typeName',
                                    valueField: 'value',
                                    isLike: false,
                                    store: {
                                        xtype: 'store',
                                        fields: ['value', 'typeName'],
                                        data: [
                                            {
                                                value: 'ImpactSvg',
                                                typeName: 'ImpactSvg'
                                            },
                                            {
                                                value: 'ImpactPdf',
                                                typeName: 'ImpactPdf'
                                            },
                                            {
                                                value: '',
                                                typeName: i18n.getKey('allType')
                                            }
                                        ]
                                    },
                                    fieldLabel: i18n.getKey('type'),
                                    itemId: 'type'
                                }
                            ]
                        },
                        gotoConfigHandler: function () {
                            var value = this.getSingleValue();
                            JSOpen({
                                id: 'dsdatasourcepage',
                                itemId: 'dsdatasource',
                                url: path + 'partials/compose/dsdatasource/main.html?id=' + value,
                                title: i18n.getKey('dsdatasource'),
                                refresh: true
                            })
                        },
                        gridCfg: {
                            store: dataSourceStore,
                            height: 300,
                            width: 600,
                            autoScroll: true,
                            columns: [
                                {
                                    text: i18n.getKey('id'),
                                    width: 80,
                                    dataIndex: '_id',
                                },
                                {
                                    text: i18n.getKey('type'),
                                    width: 140,
                                    dataIndex: 'type'
                                },
                                {
                                    text: i18n.getKey('version'),
                                    width: 100,
                                    dataIndex: 'version'
                                },
                                {
                                    xtype: "auto_bread_word_column",
                                    text: i18n.getKey('description'),
                                    width: 220,
                                    flex: 1,
                                    dataIndex: 'description',
                                }
                            ],
                            bbar: {
                                xtype: 'pagingtoolbar',
                                store: dataSourceStore,
                                displayInfo: true, // 是否 ? 示， 分 ? 信息
                            }
                        }
                    },
                    {
                        name: 'strategy',
                        xtype: 'combobox',
                        readOnly: true,
                        displayField: 'strategy',
                        valueField: 'strategy',
                        store: {
                            xtype: 'store',
                            fields: ['strategy'],
                            data: [
                                {
                                    strategy: 'manyToOne'
                                },
                                {
                                    strategy: 'fromFileService'
                                }
                            ]
                        },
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
                        xtype: 'placeholder_composing_v2',
                        width: '100%',
                        name: 'impressionPlaceholders',
                        fieldLabel: i18n.getKey('impression') + i18n.getKey('placeholders'),
                        itemId: 'impPlaceholdersV2',
                        pageType: 'dssheettemplateconfig',
                        gridConfig: {
                            minHeight: 100,
                            width: null,
                        },

                    },
                    {
                        xtype: 'placeholders',
                        name: 'placeholders',
                        fieldLabel: i18n.getKey('placeholders'),
                        itemId: 'placeholders',
                        width: '100%',
                        gridConfig: {
                            height: '',
                            minHeight: 100,
                            width: null,
                        },
                    },
                ]
            }

        ];
        me.callParent();
    }
})
