Ext.Loader.syncRequire(["CGP.compose.dspagetemplateconfig.model.Dspagetemplateconfig",
    "CGP.compose.dsdatasource.view.DatasourceCombo",
    "CGP.common.field.TemplateUpload"]);
Ext.define('CGP.compose.dspagetemplateconfig.Information', {
    extend: 'Ext.ux.form.ErrorStrickForm',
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
        var controller = Ext.create('CGP.compose.dspagetemplateconfig.controller.Controller');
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
            pageType: 'dspagetemplateconfig'
        });
        me.items = [
            {
                name: 'pageType',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('pageType'),
                itemId: 'pageType',
                allowBlank: false
            },
            {
                name: 'dataSourceId',
                xtype: 'datasourcecombo',
                id: 'dataSourceId',
                fieldLabel: i18n.getKey('dataSourceId'),
                itemId: 'dataSourceId',
                displayField: '_id',
                valueField: '_id',
                editable: false,
                store: dataSourceStore
            },
            {
                name: 'templateFileName',
                xtype: 'templatefield',
                fieldLabel: i18n.getKey('templateFileName'),
                itemId: 'templateFileName',
                allowBlank: false,
                url: adminPath + 'api/dynamicsize/file/upload?type=',
                useType: 'PAGE_TEMPLATE',
                allowFileType: ['.svg', '.pdf'],
            },
            {
                xtype: 'textfield',
                fieldLabel: i18n.getKey('templateFileNameV2'),
                name: 'templateFileNameV2',
                //hidden: true,
                fieldStyle: 'background-color:silver',
                itemId: 'templateFileNameV2',
                readOnly: true
            },
            {
                name: 'description',
                xtype: 'textarea',
                fieldLabel: i18n.getKey('description'),
                itemId: 'description',
            },
            impPlaceholdersV2,
            impPlaceholders,
            placeholders,
        ];

        me.callParent(arguments);
    },
    validateForm: function () {
        var me = this;
        if (!me.isValid()) {
            Ext.Msg.alert('WARN', 'Requeied infomation must not be blank!');
        }
    },
    getValue: function () {
        var me = this;
        me.validateForm();
        var items = me.items.items;
        var data = {};
        for (var i = 0; i < items.length; i++) {
            var item = items[i];
            if (item.hidden)
                continue;
            if (item.xtype == 'datasourcecombo') {
                data[item.name] = item.getSingleValue();
            } else if (item.xtype == 'gridfield' ||
                item.itemId == 'impPlaceholdersV2' ||
                item.itemId == 'impPlaceholders' ||
                item.itemId == 'placeholders') {
                data[item.name] = item.getSubmitValue();
            } else {
                data[item.name] = item.getValue();
            }
        }

        return data;
    },

    refreshData: function (data) {
        var me = this, isV2 = true;
        var items = me.items.items;
        if (Ext.isArray(data?.impressionPlaceholders) && data['impressionPlaceholders'][0]?.contentType) {
            isV2 = false;
        }
        me.switchShow(isV2);
        Ext.Array.each(items, function (item) {
            if (item.xtype == 'datasourcecombo') {
                item.setSingleValue(data[item.name]);
            } else if (item.xtype == 'gridfield' ||
                item.itemId == 'impPlaceholdersV2' ||
                item.itemId == 'impPlaceholders' ||
                item.itemId == 'placeholders') {
                if (!item.hidden)
                    item.setSubmitValue(data[item.name])
            } else {
                item.setValue(data[item.name]);
            }
        })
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
});
