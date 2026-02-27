/**
 * Created by admin on 2020/9/14.
 */
Ext.define('CGP.compose.dsurltemplate.view.RequestTemplateGrid', {
    extend: 'Ext.ux.form.SingleGridComBox',
    alias: ['widget.requestgridcomb'],
    requires: [
        'Ext.selection.CellModel'],
    diyGetValue: function () {
        return this.getSingleValue();
    },
    diySetValue: function (data) {
        if (data) {
            this.setInitialValue([data]);
        } else {
            this.setSingleValue();

        }
    },
    gotoConfigHandler: function () {
        var me = this;
        var value = me.getArrayValue();
        JSOpen({
            id: 'dataSourcepepage',
            url: path + 'partials/compose/dsrequesttemplate/main.html?dataSourceId=' + value._id,
            title: i18n.getKey('dsrequesttemplate'),
            refresh: true
        });
    },
    initComponent: function () {
        var me = this;
        //var store=Ext.data.storem
        var controller = Ext.create("CGP.compose.dsdatasource.controller.Controller");
        me.gridCfg = {
            store: me.store,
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
                    text: i18n.getKey('method'),
                    width: 80,
                    dataIndex: 'method'
                },
                {
                    text: i18n.getKey('description'),
                    width: 220,
                    dataIndex: 'description',
                    renderer: function (value, metaData, record, rowIndex) {
                        metaData.tdAttr = 'data-qtip="' + "<div>" + value + "</div>" + '"';
                        return value
                    }
                },
                {
                    text: i18n.getKey('urlTemplate'),
                    width: 100,
                    dataIndex: 'urlTemplate'
                },
                {
                    text: i18n.getKey('bodyTemplate'),
                    width: 100,
                    dataIndex: 'bodyTemplate'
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
                        labelWidth: 40,
                        hideTrigger: true
                    },
                    {
                        xtype: 'combobox',
                        editable: false,
                        displayField: 'typeName',
                        valueField: 'value',
                        store: {
                            xtype: 'store',
                            fields: ['value', 'typeName'],
                            data: [
                                {
                                    value: 'POST',
                                    typeName: 'POST'
                                },
                                {
                                    value: 'GET',
                                    typeName: 'GET'
                                },
                                {
                                    value: '',
                                    typeName: i18n.getKey('allMethod')
                                }
                            ]
                        },
                        value: '',
                        fieldLabel: i18n.getKey('method'),
                        name: 'method',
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
            bbar: {
                xtype: 'pagingtoolbar',
                store: me.store,
            }
        };
        me.callParent();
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
            if (items[i].xtype == 'numberfield') {
                query.type = 'number';
            }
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
})