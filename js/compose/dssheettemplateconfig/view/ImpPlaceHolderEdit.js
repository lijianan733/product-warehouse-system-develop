/**
 * Created by admin on 2020/9/15.
 */
Ext.define("CGP.compose.dssheettemplateconfig.view.ImpPlaceHolderEdit", {
    extend: 'Ext.ux.form.ErrorStrickForm',
    requires:['CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.ComposingElements'],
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
        var elmentStore=Ext.data.StoreManager.get('composingElStore');
        me.items=[
            {
                xtype: 'textfield',
                name: 'id',
                fieldLabel: i18n.getKey('id'),
                itemId: 'id',
                allowBlank: false,
                emptyText:'template element id',
                allowDecimals:false
            },
            {
                xtype: 'numberfield',
                name: 'index',
                fieldLabel: i18n.getKey('index'),
                itemId: 'index',
                allowBlank: false,
                minValue:1,
                value:1,
                allowDecimals:false
            },
            {
                xtype:'composingelements',
                name: 'contentType',
                fieldLabel: i18n.getKey('contentType'),
                itemId: 'contentType',
                displayField: 'name',
                valueField: 'name',
                multiSelect: false,
                allowBlank: false,
                editable:false,
                store:elmentStore
            },
            {
                xtype: 'numberfield',
                name: 'contentSortOrder',
                fieldLabel: i18n.getKey('contentSortOrder'),
                itemId: 'contentSortOrder',
                allowBlank: false,
                minValue:1,
                value:1,
                allowDecimals:false
            },
//            {
//                xtype: 'numberfield',
//                name: 'sortOrder',
//                fieldLabel: i18n.getKey('sortOrder'),
//                itemId: 'sortOrder',
//                allowBlank: false,
//                minValue:1,
//                value:1,
//                allowDecimals:false
//            },
            {
                xtype: 'numberfield',
                name: 'rotate',
                fieldLabel: i18n.getKey('rotate'),
                itemId: 'rotate',
                value:0
            },
            {
                xtype: 'numberfield',
                name: 'x',
                fieldLabel: i18n.getKey('x'),
                itemId: 'x'
            },
            {
                xtype: 'numberfield',
                name: 'y',
                fieldLabel: i18n.getKey('y'),
                itemId: 'y'
            },
            {
                xtype: 'numberfield',
                name: 'width',
                fieldLabel: i18n.getKey('width'),
                itemId: 'width'
            },
            {
                xtype: 'numberfield',
                name: 'height',
                fieldLabel: i18n.getKey('height'),
                itemId: 'height'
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
//            item.setValue(data[item.name]);
            if(item.xtype=='composingelements'){
                item.setInitialValue([data[item.name]]);
            }
            else{
                item.setValue(data[item.name]);
            }
        })
    },
    getValue: function () {
        var me = this,data={};
        var placeHolderModel=Ext.create('CGP.compose.dssheettemplateconfig.model.ImpPlaceholder');
        var items = me.items.items;

        Ext.Array.each(items, function (item) {
            if(item.xtype=='composingelements'){
                placeHolderModel.set(item.name,item.getSubmitValue());
                var elObj=item.getValue();
                var elClazz=elObj[Object.keys(elObj)[0]]['clazz'];
                data['isSignature']=elClazz!='com.qpp.page.page.config.UnifiedPageConfig';
            }
            else{
                placeHolderModel.set(item.name,item.getValue());
            }

        });
        return placeHolderModel.data;
    }
});
