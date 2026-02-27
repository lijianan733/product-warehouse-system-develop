Ext.Loader.syncRequire([
    'CGP.pagecontentschemav3.view.EffectTypeField'
])
Ext.define('CGP.pagecontentschemav3.view.uploadpcstemplate.TemplateForm', {
    extend: 'Ext.form.Panel',
    bodyPadding: 20,
    initComponent: function () {
        var me = this;
        var pcsInfo = {
            xtype: 'uxfieldset',
            collapsible: false,
            profileStore: null,//所有能使用的profile,若没有则隐藏
            style: {
                borderRadius: '10px'
            },
            itemId: 'pcsInfo',
            title: "<font style= ' color:green;font-weight: bold'>" + i18n.getKey('PCS') + i18n.getKey('info') + '</font>',
            defaults: {
                width: 500
            },
            items: [
                {
                    xtype: 'textfield',
                    name: 'name',
                    fieldLabel: i18n.getKey('name'),
                },
                {
                    xtype: 'textfield',
                    name: 'description',
                    fieldLabel: i18n.getKey('description'),
                },
                {
                    name: 'width',
                    fieldLabel: i18n.getKey('width'),
                    xtype: 'numberfield',
                    hideTrigger: true,
                    itemId: 'width',
                    minValue: 0,
                    allowBlank: false
                },
                {
                    name: 'height',
                    fieldLabel: i18n.getKey('height'),
                    xtype: 'numberfield',
                    hideTrigger: true,
                    itemId: 'height',
                    minValue: 0,
                    allowBlank: false
                },
                {
                    name: 'structVersion',
                    fieldLabel: i18n.getKey('配置版本'),
                    xtype: 'numberfield',
                    hideTrigger: true,
                    itemId: 'structVersion',
                    allowBlank: false,
                    value: 3,
                    readOnly: true,
                    submitEmptyText: false,
                    diySetValue: Ext.emptyFn,
                },
            ]
        };
        var layerInfo = {
            xtype: 'uxfieldset',
            collapsible: false,
            profileStore: null,//所有能使用的profile,若没有则隐藏
            style: {
                borderRadius: '10px'
            },
            itemId: 'layerInfo',
            title: "<font style= ' color:green;font-weight: bold'>" + i18n.getKey('layer') + '</font>',
            defaults: {
                width: 500
            },
            items: [
                {
                    xtype: 'textfield',
                    name: 'description',
                    fieldLabel: i18n.getKey('description'),
                },
                {
                    xtype: 'effect_type_field',
                    queryMode: 'local',
                    allowBlank: true,
                    haveReset: true,
                },
            ]
        };
        var uploadPicture = {
            xtype: 'uxfieldset',
            collapsible: false,
            profileStore: null,//所有能使用的profile,若没有则隐藏
            style: {
                borderRadius: '10px'
            },
            itemId: 'uploadPicture',
            title: "<font style= ' color:green;font-weight: bold'>" + i18n.getKey('uploadPicture') + '</font>',
            defaults: {
                width: 500
            },
            items: [
                {
                    name: 'x',
                    fieldLabel: i18n.getKey('x'),
                    xtype: 'numberfield',
                    hideTrigger: true,
                    itemId: 'x',
                    allowBlank: false
                },
                {
                    name: 'y',
                    fieldLabel: i18n.getKey('y'),
                    xtype: 'numberfield',
                    hideTrigger: true,
                    itemId: 'y',
                    allowBlank: false
                }, {
                    name: 'width',
                    fieldLabel: i18n.getKey('width'),
                    xtype: 'numberfield',
                    hideTrigger: true,
                    minValue: 0,
                    itemId: 'width',
                    allowBlank: false
                },
                {
                    name: 'height',
                    fieldLabel: i18n.getKey('height'),
                    xtype: 'numberfield',
                    hideTrigger: true,
                    minValue: 0,
                    itemId: 'height',
                    allowBlank: false
                }
            ]
        }
        me.items = [
            pcsInfo, layerInfo, uploadPicture
        ];
        me.callParent(arguments);

    },
    getValue: function () {
        var me = this;
        var pcsInfo = me.getComponent('pcsInfo').getValue();
        var layerInfo = me.getComponent('layerInfo').getValue();
        var uploadPicture = me.getComponent('uploadPicture').getValue();
        layerInfo = Ext.Object.merge(layerInfo,{"clazz": "Layer",
            "tags": [],
            "readOnly": false,
            "_id": JSGetCommonKey()})
        var a = pcsInfo;
        uploadPicture = Ext.Object.merge(uploadPicture,{
            "clazz": "UploadPicture",
            "readOnly": false,
            "tags": [],
            "scale": 1,
            "printFile": "",
            "imageName": "",
            "_id": JSGetCommonKey()})
        layerInfo.items = [uploadPicture];
        pcsInfo.layers = [layerInfo];
        pcsInfo.clazz = 'com.qpp.cgp.domain.bom.PageContentSchema';

        return pcsInfo;
    }
});
