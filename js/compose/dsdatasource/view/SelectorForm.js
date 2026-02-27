/**
 * Created by admin on 2020/9/18.
 */
Ext.define("CGP.compose.dsdatasource.view.SelectorForm", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    requires:[],
    layout: {
        type: 'table',
        columns: 2
    },
    fieldDefaults: {
        labelAlign: 'right',
        width: 280,
        labelWidth: 120,
        msgTarget: 'side'
    },
    autoScroll: true,
    scroll: 'vertical',
    border:false,
    padding:'20',
    data: null,
    initComponent: function () {
        var me = this;
        var urlTemplateStore=Ext.getStore('urlTemplateStore');
        me.items=[
            {
                xtype: 'textfield',
                name: 'key',
                fieldLabel: i18n.getKey('key'),
                itemId: 'key',
                allowBlank: false
            },
            {
                xtype: 'textfield',
                name: 'selector',
                fieldLabel: i18n.getKey('selector'),
                itemId: 'selector'
            },
            {
                name: "urlTemplateId",
                fieldLabel: i18n.getKey('urlTemplateId'),
                itemId: 'urlTemplateId',
                xtype: 'singlegridcombo',
                displayField: '_id',
                valueField: '_id',
                editable: false,
                store: urlTemplateStore,
                matchFieldWidth: false,
                autoScroll: true,
                gridCfg: {
                    store: urlTemplateStore,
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
                                fieldLabel: i18n.getKey('description'),
                                name: 'description',
                                labelWidth: 40
                            },
                            {
                                xtype: 'button',
                                text: i18n.getKey('search'),
                                handler: me.searchGridCombo,
                                width: 80
                            },
                            {
                                xtype: 'button',
                                text: i18n.getKey('clear'),
                                handler: me.clearParams,
                                width: 80
                            }
                        ]
                    },
                    bbar: Ext.create('Ext.PagingToolbar', {
                        store: urlTemplateStore,
                        displayInfo: true, // 是否 ? 示， 分 ? 信息
                        displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                        emptyMsg: i18n.getKey('noData')
                    })
                }
            },
            {
                xtype: 'textfield',
                name: 'attr',
                fieldLabel: i18n.getKey('attr'),
                itemId: 'attr'
            },
            {
                xtype: 'textfield',
                name: 'converter',
                fieldLabel: i18n.getKey('converter'),
                itemId: 'converter'
            },
            {
                xtype: 'textfield',
                name: 'svgWidthOffset',
                fieldLabel: i18n.getKey('svgWidthOffset'),
                itemId: 'svgWidthOffset'
            },
            {
                xtype: 'textfield',
                name: 'svgHeightOffset',
                fieldLabel: i18n.getKey('svgHeightOffset'),
                itemId: 'svgHeightOffset'
            },
            {
                xtype: 'textfield',
                name: 'strokWidth',
                fieldLabel: i18n.getKey('strokWidth'),
                itemId: 'strokWidth'
            }
        ];
        me.callParent(arguments);
    },
    listeners: {
        afterrender: function (comp) {
            if (!Ext.isEmpty(comp.data)) {
                comp.setValue(comp.data);
            }
        }
    },


    setValue: function (data) {
        var me = this;
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if(item.xtype=='singlegridcombo'){
                item.setSingleValue(data[item.name]);
            }
            else{
                item.setValue(data[item.name]);
            }
        })
    },
    getValue: function () {
        var me = this,data={};
        var items = me.items.items;

        Ext.Array.each(items, function (item) {
            if(item.xtype=='singlegridcombo'){
                data[item.name]=item.getSingleValue();
            }
            else{
                data[item.name]=item.getValue();
            }

        });
        return data;
    },
    searchGridCombo: function () {
        var queries = [];

        var items = this.ownerCt.items.items;

        var store = this.ownerCt.ownerCt.getStore();

        var params = {};

        for (var i = 0; i < items.length; i++) {
            var query = {};
            if (items[i].xtype == 'button')
                continue;
            if (Ext.isEmpty(items[i].value))
                continue;
            query.name = items[i].name;
            if (!Ext.isEmpty(items[i].isLike) && !items[i].isLike) {
                query.value = items[i].getValue();
            } else if (Ext.isEmpty(items[i].isLike) || items[i].isLike) {
                query.value = '%' + items[i].getValue() + '%'
            }
            query.type = 'string';
            queries.push(query);
        }

        if (queries.length > 0) {
            store.proxy.extraParams = {
                filter: Ext.JSON.encode(queries)
            }
        } else {
            store.proxy.extraParams = null;
        }
        store.loadPage(1);
    },
    clearParams: function () {
        var items = this.ownerCt.items.items;
        var store = this.ownerCt.ownerCt.getStore();
        for (var i = 0; i < items.length; i++) {
            if (items[i].xtype == 'button')
                continue;
            if (Ext.isEmpty(items[i].value))
                continue;
            items[i].setValue('');
        }
        store.proxy.extraParams = null;
    }
});
