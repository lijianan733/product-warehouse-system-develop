Ext.Loader.syncRequire(["CGP.compose.dsdatasource.model.DsdataSource"]);
Ext.define('CGP.compose.dsdatasource.view.Information', {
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
        var controller = Ext.create('CGP.compose.dsdatasource.controller.Controller');

        var selectField = Ext.create("CGP.compose.dsdatasource.view.selectors", {
            name: 'selectors',
            fieldLabel: i18n.getKey('selectors'),
            itemId: 'selectors'
        });
        me.items = [
            {
                name: 'type',
                xtype: 'combobox',
                editable: false,
                displayField: 'typeName',
                valueField: 'value',
                store: new Ext.data.Store({
                    fields: ['value', 'typeName'],
                    data: [
                        {
                            value: 'ImpactSvg',
                            typeName: 'ImpactSvg'
                        },
                        {
                            value: 'ImpactPdf',
                            typeName: 'ImpactPdf'
                        }
                    ]
                }),
                fieldLabel: i18n.getKey('type'),
                itemId: 'type',
                width: 350,
                allowBlank: false
            },
            {
                name: 'version',
                xtype: 'numberfield',
                fieldLabel: i18n.getKey('version'),
                itemId: 'version',
                width: 350
            },
            {
                name: 'description',
                xtype: 'textareafield',
                fieldLabel: i18n.getKey('description'),
                itemId: 'description',
                cols: 10,
                width: 350
            },
            selectField
        ];

        me.callParent(arguments);
//        me.listeners = {
//            "render": function (me) {
//                var selctGrid = Ext.create("CGP.compose.dsdatasource.view.selectors");
//                me.form.add(selctGrid);
//            }
//        };
    },

    getValue: function () {
        var me = this;
        var items = me.items.items;
        var data = {};
        Ext.Array.each(items, function (item) {
            if (item.xtype == 'gridfield' || item.itemId == 'selectors') {
                data[item.name] = item.getSubmitValue();
            } else {
                data[item.name] = item.getValue();
            }

        });

        return data;
    },

    refreshData: function (data) {
        var me = this;
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (item.xtype == 'gridfield' || item.itemId == 'selectors') {
                item.setSubmitValue(data[item.name])
            } else {
                item.setValue(data[item.name]);
            }
        })
    }
});