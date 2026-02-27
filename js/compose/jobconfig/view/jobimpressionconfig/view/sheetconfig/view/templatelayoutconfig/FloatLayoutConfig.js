/**
 * @Description:
 * @author nan
 * @date 2024/7/23
 */
Ext.Loader.syncRequire([
    'CGP.compose.jobconfig.controller.Controller',
    'CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.store.ComposingElements',
    'CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.PageOrSignatureGridField'
])
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.FloatLayoutConfig", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    msgTarget: 'none',
    width: 800,
    border: false,
    data: null,
    isValidForItems: true,
    defaults: {
        width: 380,
        allowBlank: false,
        margin: '0 0'
    },
    layout: {
        type: 'column',
    },
    jobConfigId: '',
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.compose.jobconfig.controller.Controller');
        var localPageConfigStore = Ext.create('Ext.data.Store', {
            pageSize: 5,
            proxy: {
                type: 'pagingmemory'
            },
            fields: [
                '_id', 'name', 'format', 'clazz',
                {
                    name: 'id',
                    type: 'string',
                    convert: function (value, record) {
                        return record.get('_id');
                    }
                }
            ],
            data: []
        });
        me.items = [
            {
                xtype: 'hiddenfield',
                itemId: 'clazz',
                name: 'clazz',
                value: 'com.qpp.impression.domain.container.layout.floatlayout.FloatLayoutConfig'
            },
            {
                xtype: 'combo',
                name: 'elementAlign',
                itemId: 'elementAlign',
                width: 380,
                fieldLabel: i18n.getKey('page间对齐方式'),
                editable: false,
                valueField: 'value',
                displayField: 'display',
                titleField: 'title',
                store: {
                    xtype: 'store',
                    fields: ['value', 'display', 'title'],
                    data: [
                        {
                            value: 'TOP',
                            display: '顶端对齐',
                            title: 'TOP 顶端对齐'
                        },
                        {
                            value: 'CENTER',
                            display: '居中对齐',
                            title: 'CENTER 居中对齐'
                        },
                        {
                            value: 'BOTTOM',
                            display: '底端对齐',
                            title: 'BOTTOM 底端对齐'
                        }
                    ]
                }
            },
            {
                xtype: 'combo',
                name: 'elementPlaceWay',
                fieldLabel: i18n.getKey('page间排布方式'),
                itemId: 'elementPlaceWay',
                editable: false,
                width: 380,
                valueField: 'value',
                displayField: 'display',
                titleField: 'title',
                colspan: 2,
                store: {
                    xtype: 'store',
                    fields: ['value', 'display', 'title'],
                    data: [
                        {
                            value: 'LRTB',
                            display: '从左到右,从上到下',
                            title: '从左到右,从上到下'
                        },
                        {
                            value: 'LRBT',
                            display: '从左到右,从下到上',
                            title: '从左到右,从下到上'
                        },
                        {
                            value: 'RLTB',
                            display: '从右到左,从上到下',
                            title: '从右到左,从上到下'
                        },
                        {
                            value: 'RLBT',
                            display: '从右到左,从下到上',
                            title: '从右到左,从下到上'
                        },
                        {
                            value: 'TBLR',
                            display: '从上到下,从左到右',
                            title: '从上到下,从左到右'
                        },
                        {
                            value: 'TBRL',
                            display: '从上到下,从右到左',
                            title: '从上到下,从右到左'
                        },
                        {
                            value: 'BTLR',
                            display: '从下到上,从左到右',
                            title: '从下到上,从左到右'
                        },
                        {
                            value: 'BTRL',
                            display: '从下到上,从右到左',
                            title: '从下到上,从右到左'
                        },
                    ]
                }
            },
            {
                xtype: 'uxfieldcontainer',
                name: 'elementSort',
                itemId: 'elementSort',
                width: 800,
                layout: 'hbox',
                msgTarget: 'none',
                colspan: 3,
                defaults: {},
                items: [
                    {
                        xtype: 'hiddenfield',
                        name: 'clazz',
                        itemId: 'clazz',
                        value: 'com.qpp.impression.domain.container.layout.flow.SortType'
                    },
                    {
                        xtype: 'combo',
                        name: 'orderItemSort',
                        fieldLabel: i18n.getKey('page排序\n(根据订单项排序)'),
                        itemId: 'orderItemSort',
                        editable: false,
                        valueField: 'value',
                        displayField: 'display',
                        titleField: 'title',
                        value: 'ASC',
                        allowBlank: false,
                        store: {
                            xtype: 'store',
                            fields: ['value', 'display', 'title'],
                            data: [
                                {
                                    value: 'ASC',
                                    display: '升序',
                                    title: 'ASC 升序'
                                },
                                {
                                    value: 'DESC',
                                    display: '降序',
                                    title: 'DESC 降序'
                                },
                            ]
                        }
                    },
                    {
                        xtype: 'combo',
                        name: 'pageSort',
                        fieldLabel: i18n.getKey('page排序\n(订单项内page排序)'),
                        itemId: 'pageSort',
                        editable: false,
                        valueField: 'value',
                        displayField: 'display',
                        titleField: 'title',
                        value: 'ASC',
                        allowBlank: false,
                        store: {
                            xtype: 'store',
                            fields: ['value', 'display', 'title'],
                            data: [
                                {
                                    value: 'ASC',
                                    display: '升序',
                                    title: 'ASC 升序'
                                },
                                {
                                    value: 'DESC',
                                    display: '降序',
                                    title: 'DESC 降序'
                                },
                            ]
                        }
                    },
                ]
            },
            {
                xtype: 'uxfieldcontainer',
                name: 'layoutAlign',
                itemId: 'layoutAlign',
                width: 800,
                layout: 'hbox',
                colspan: 3,
                msgTarget: 'none',
                allowBlank: false,
                defaults: {},
                items: [
                    {
                        xtype: 'combo',
                        fieldLabel: i18n.getKey('布局对齐方式(水平)'),
                        itemId: 'horizontalAlign',
                        name: 'horizontalAlign',
                        editable: false,
                        width: 380,
                        allowBlank: false,
                        valueField: 'value',
                        displayField: 'display',
                        titleField: 'title',
                        tipInfo: 'Flow布局与排版区域的对齐方式',
                        store: {
                            xtype: 'store',
                            fields: ['value', 'display', 'title'],
                            data: [
                                {
                                    value: 'LEFT',
                                    display: '左对齐',
                                    title: 'LEFT 左对齐'
                                },
                                {
                                    value: 'CENTER',
                                    display: '水平居中',
                                    title: 'CENTER 水平居中'
                                },
                                {
                                    value: 'RIGHT',
                                    display: '右对齐',
                                    title: 'RIGHT 右对齐'
                                }
                            ]
                        }
                    },
                    {
                        xtype: 'combo',
                        fieldLabel: i18n.getKey('布局对齐方式(垂直)'),
                        itemId: 'verticalAlign',
                        name: 'verticalAlign',
                        editable: false,
                        width: 380,
                        allowBlank: false,
                        valueField: 'value',
                        displayField: 'display',
                        titleField: 'title',
                        tipInfo: 'Flow布局与排版区域的对齐方式',
                        store: {
                            xtype: 'store',
                            fields: ['value', 'display', 'title'],
                            data: [
                                {
                                    value: 'TOP',
                                    display: '顶端对齐',
                                    title: 'TOP 顶端对齐'
                                },
                                {
                                    value: 'CENTER',
                                    display: '垂直居中',
                                    title: 'CENTER 垂直居中'
                                },
                                {
                                    value: 'BOTTOM',
                                    display: '底端对齐',
                                    title: 'BOTTOM 底端对齐'
                                }
                            ]
                        }
                    },
                ]
            },
            {
                xtype: 'uxfieldcontainer',
                name: 'composingArea',
                itemId: 'composingArea',
                fieldLabel: '可排版区域',
                width: 800,
                colspan: 2,
                defaults: {
                    width: 150,
                    labelWidth: 60,
                    margin: '0 0',
                    allowBlank: false,
                },
                msgTarget: 'none',
                layout: {
                    type: 'hbox',
                    align: 'middle',
                    pack: 'center'
                },
                items: [
                    {
                        xtype: 'numberfield',
                        name: 'x',
                        allowDecimals: true,
                        decimalPrecision: 2,
                        fieldLabel: '起点(X)',
                        minValue: 0,
                        itemId: 'X'
                    },
                    {
                        xtype: 'numberfield',
                        name: 'y',
                        allowDecimals: true,
                        minValue: 0,
                        decimalPrecision: 2,
                        fieldLabel: '起点(Y)',
                        itemId: 'Y'
                    },
                    {
                        xtype: 'numberfield',
                        name: 'width',
                        marin: '5 0 0 100',
                        allowDecimals: true,
                        minValue: 0,
                        decimalPrecision: 2,
                        fieldLabel: '宽',
                        itemId: 'width',
                    },
                    {
                        xtype: 'numberfield',
                        name: 'height',
                        allowDecimals: true,
                        decimalPrecision: 2,
                        minValue: 0,
                        fieldLabel: '高',
                        itemId: 'height'
                    }
                ]
            },
            {
                xtype: 'page_or_signature_gridfield',
                name: 'elements',
                itemId: 'elements',
                width: 800,
                margin: '10 0 0 0',
                allowBlank: true,//允许为空
                tipInfo: '如果不配置该项代,表使用当前JobConfig的所有page进行布局',
                jobConfigId: JSGetQueryString('jobConfigId')
            },

        ];
        me.callParent(arguments);
    },
    listeners: {
        afterrender: function (comp) {
            if (!Ext.isEmpty(comp.data)) {
                comp.setValue(comp.data);
            }
            //异步加载jobConfig数据
            var url = composingPath + `api/jobConfigs/${JSGetQueryString('jobConfigId')}`;
            JSAjaxRequest(url, "GET", true, null, null, function (require, success, response) {
                if (success) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    if (responseText.success) {
                        comp.jobConfigData = responseText.data;
                    }
                }
            });
        }
    },
});
