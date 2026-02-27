/**
 * Created by shirley on 2021/07/15
 */
Ext.define('CGP.pcspreprocesscommonsource.view.CgpDynamicSizeSourceForm', {
    extend: 'CGP.pcspreprocesscommonsource.view.SubEditForm',
    designId: '',
    defaults: {
        padding: '10 25 5 25',
        width: 375,
        labelAlign: 'left',
        labelWidth: 120
    },
    isValidForItems: true,
    initComponent: function () {
        var me = this;
        var inputConfig = {
            xtype: 'multicombobox',
            flex: 1,
            width: 350,
            margin: '5 25',
            valueField: 'value',
            displayField: 'value',
            allowBlank: false,
            multiSelect: true,
            editable: true,
            store: {
                xtype: 'store',
                fields: [
                    {
                        name: 'value',
                        type: 'string'
                    }
                ],
                data: [
                    {
                        "value": "All"
                    },
                    {
                        "value": "Emboss"
                    },
                    {
                        "value": "position line"
                    },
                    {
                        "value": "Graphics"
                    },
                    {
                        "value": "Tansparent_Line"
                    },
                    {
                        "value": "Bleeds_Cut_White_Mask"
                    },
                    {
                        "value": "Description"
                    },
                    {
                        "value": "Bleeds"
                    },
                    {
                        "value": "Counter_Channel"
                    },
                    {
                        "value": "Crease"
                    },
                    {
                        "value": "back line"
                    },
                    {
                        "value": "Text_White_Backgroud"
                    },
                    {
                        "value": "Text"
                    },
                    {
                        "value": "Cut"
                    },
                    {
                        "value": "Score"
                    },
                    {
                        "value": "Needle"
                    },
                    {
                        "value": "Folding"
                    },
                    {
                        "value": "Half threading"
                    },
                    {
                        "value": "Safe"
                    },
                    {
                        "value": "white position line"
                    }
                ]
            },
        };
        var templateStore = Ext.create('CGP.dynamicsizesmallversiontest.store.TemplateStore')
        me.items = [
            {
                name: 'clazz',
                itemId: 'clazz',
                xtype: 'textfield',
                hidden: true,
                allowBlank: false,
                value: 'com.qpp.cgp.domain.pcspreprocess.source.CgpDynamicSizeSourceConfig'
            },
            {
                name: 'format',
                itemId: 'format',
                xtype: 'combo',
                fieldLabel: i18n.getKey('format'),
                store: Ext.create("Ext.data.Store", {
                    fields: [
                        {name: 'value', type: 'string'}
                    ],
                    data: [
                        {value: 'pdf'},
                        {value: 'svg'}
                    ]
                }),
                valueField: 'value',
                displayField: 'value',
                value: 'svg',
                editable: false,
                allowBlank: false,

            },
            {
                name: 'dpi',
                xtype: 'combo',
                itemId: 'dpi',
                fieldLabel: 'dpi',
                store: Ext.create("Ext.data.Store", {
                    fields: [
                        {name: 'value', type: 'string'}
                    ],
                    data: [
                        {value: 72},
                        {value: 100},
                        {value: 300}
                    ]
                }),
                valueField: 'value',
                displayField: 'value',
                value: 72,
                editable: true,
                allowBlank: false
            },
            {
                name: 'standardExpression',
                width: 397,
                itemId: 'standardExpression',
                xtype: 'valueexfield',
                allowBlank: true,
                fieldLabel: i18n.getKey('standardExpression'),
                commonPartFieldConfig: {
                    defaultValueConfig: {
                        type: 'String',
                        clazz: 'com.qpp.cgp.value.ConstantValue',
                        typeSetReadOnly: true,
                        clazzSetReadOnly: false
                    }
                }
            },
            {
                xtype: 'gridcombo',
                name: 'standard',
                itemId: 'standard',
                allowBlank: true,
                haveReset: true,
                isHiddenCheckSelected: false,
                fieldLabel: i18n.getKey('standard'),
                displayField: 'name',
                valueField: 'name',
                store: templateStore,
                editable: false,
                multiSelect: false,
                matchFieldWidth: false,
                gridCfg: {
                    store: templateStore,
                    height: 400,
                    width: 800,
                    columns: [
                        {
                            text: i18n.getKey('id'),
                            width: 120,
                            dataIndex: '_id',
                        },
                        {
                            text: i18n.getKey('name'),
                            dataIndex: 'name',
                            width: 250,
                        },
                        {
                            text: i18n.getKey('description'),
                            dataIndex: 'description',
                            width: 250,
                        },
                        {
                            text: i18n.getKey('type'),
                            dataIndex: 'type',
                            flex: 1
                        },
                    ],
                    bbar: Ext.create('Ext.PagingToolbar', {
                        store: templateStore,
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
                        width: 250,
                        isLike: false,
                    },
                    items: [
                        {
                            xtype: 'numberfield',
                            fieldLabel: i18n.getKey('id'),
                            name: 'id',
                            itemId: '_id',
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
                            fieldLabel: i18n.getKey('description'),
                            name: 'description',
                            itemId: 'description'
                        },
                        {
                            xtype: 'combo',
                            fieldLabel: i18n.getKey('type'),
                            name: 'type',
                            itemId: 'type',
                            valueField: 'value',
                            displayField: 'display',
                            editable: false,
                            isLike: true,
                            store: {
                                fields: ['display', 'value'],
                                data: [
                                    {
                                        display: 'COMPOSING',
                                        value: 'COMPOSING'
                                    },
                                    {
                                        display: 'CONFIGURATION',
                                        value: 'CONFIGURATION'
                                    }
                                ]
                            },
                        }
                    ]
                },
                diySetValue: function (data) {
                    console.log('xx')
                    if (data) {
                        this.setValue({
                            name: data
                        });
                    }
                },
                diyGetValue: function () {
                    return this.getDisplayValue();
                }
            },
            {
                xtype: 'arraydatafield',
                name: 'palettes',
                itemId: 'palettes',
                fieldLabel: i18n.getKey('palettes'),
                allowBlank: true,
                resultType: 'Array',
                diyInputComponent: inputConfig
            },


            {
                xtype: 'arraydatafield',
                fieldLabel: i18n.getKey('excludePalettes'),
                allowBlank: true,
                resultType: 'Array',
                name: 'excludePalettes',
                itemId: 'excludePalettes',
                diyInputComponent: inputConfig
            }
        ];
        me.callParent();
    }
})