Ext.Loader.syncRequire(["CGP.compose.dsurltemplate.model.UrlTemplate","CGP.compose.dsurltemplate.view.variables"]);
Ext.define('CGP.compose.dsurltemplate.view.Information', {
    extend: 'Ext.form.Panel',
    requires:['CGP.compose.dsurltemplate.view.RequestTemplateGrid'],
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
        var controller = Ext.create('CGP.compose.dsurltemplate.controller.Controller');
        var requestStore=Ext.create("CGP.compose.dsrequesttemplate.store.RequestTemplate",{
            storeId:'requestStore'
        });
        var variablesPanle=Ext.create('CGP.compose.dsurltemplate.view.variables');
        me.items = [
            {
                name: 'type',
                xtype: 'combobox',
                editable: false,
                displayField: 'typeName',
                valueField: 'value',
                store:new Ext.data.Store({
                    fields: ['value','typeName'],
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
//            {
//                name: 'requestTemplateId',
//                xtype: 'numberfield',
//                fieldLabel: i18n.getKey('requestTemplateId'),
//                itemId: 'requestTemplateId',
//                width: 350,
//                allowBlank: false
//            },
            {
                name: "requestTemplateId",
                id: 'requestTemplateId',
                fieldLabel: i18n.getKey('requestTemplateId'),
                itemId: 'requestTemplateId',
                xtype: 'requestgridcomb',
                displayField: '_id',
                valueField: '_id',
                editable: false,
                width: 350,
                store: 'requestStore',
                matchFieldWidth: false
            },
            {
                name: 'template',
                xtype: 'textareafield',
                fieldLabel: i18n.getKey('template'),
                itemId: 'template',
                cols:10,
                width: 350
            },
            {
                name: 'description',
                xtype: 'textareafield',
                fieldLabel: i18n.getKey('description'),
                itemId: 'description',
                cols:10,
                width: 350
            },
            variablesPanle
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
    getValue: function () {
        var me = this;
        me.validateForm();
        var items = me.items.items;
        var data = {};
        Ext.Array.each(items, function (item) {
            if(item.xtype == 'gridfield'){
                data[item.name]=item.getSubmitValue();
            }
            else if (item.itemId== 'requestTemplateId') {
                data[item.name]=item.getSingleValue();
            }
            else{
                data[item.name] = item.getValue();
            }
        });

        return data;
    },

    refreshData: function (data) {
        var me = this;
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if(item.xtype == 'gridfield'){
                item.setSubmitValue(data[item.name]);
            }
            else if (item.itemId== 'requestTemplateId') {
                if(data[item.name]){
                    item.setSingleValue(data[item.name]);
                }
            }
            else {
                item.setValue(data[item.name]);
            }
        })
    }
});