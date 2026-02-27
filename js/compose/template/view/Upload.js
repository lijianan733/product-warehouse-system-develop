/**
 * Created by admin on 2020/9/19.
 */
Ext.Loader.syncRequire(['CGP.compose.template.view.overridesubmit', 'Ext.ux.form.field.TriggerField', 'Ext.ux.form.field.FileField']);
Ext.define('CGP.compose.template.view.Upload', {
    extend: 'Ext.form.Panel',
    region: 'center',
    border: false,
    bodyStyle: {
        padding: "10px"
    },

    fieldDefaults: {
        labelAlign: 'right',
        labelWidth: 120,
        msgTarget: 'side'
    },
    constructor: function (config) {
        var me = this;
        config = config || {};
        config = Ext.apply(me.config, config);
        me.initConfig(config);
        //图片上传成功后的监听器  parm (response,form)
        //me.addEvents('afterimageupload');
        me.callParent([config]);
    },
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.compose.template.controller.Controller');
        var fileUploadComp = Ext.create('Ext.ux.form.Panel', {
            width: '100%',
            autoScroll: false,
            itemId: 'fileUpload',
            border: false,
            id: 'template-upload',
            items: [
                {
                    xtype: 'uxfilefield',
                    itemId: 'files',
                    name: 'files',
                    buttonText: '选择',
                    fieldLabel: '上传模板',
                    buttonConfig: {
                        width: 70
                    },
                    width: 580,
                    height: 130,
                    allowBlank: false
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('upload'),
                    width: 70,
                    style: {
                        marginTop: '-5px',
                        marginLeft: '5px'
                    },
                    minWidth: 60,
                    handler: function (btn) {
                        var form = btn.up('form').getForm();
                        var typeCombo = btn.up('form').ownerCt.getComponent('type');
                        if (form.isValid() && typeCombo.isValid()) {
                            var url = composingPath + 'api/templates/upload?type=' + typeCombo.getValue();
                            if (JSJudgeEnv()) {
                                url = JSSetUrlParams(url, 'platform', JSJudgeEnv());
                            }
                            form.submit({
                                url: url,
                                success: function (fp, action) {
                                    var type = typeCombo.getValue();
                                    var userId = JSON.parse(Ext.util.Cookies.get('user')).userId;
                                    var sucFile = action.response.data;
                                    var data = sucFile.map(function (f) {
                                        return {
                                            "clazz": "com.qpp.composing.domain.TemplateUploadLog",
                                            fileName: f.fileName,
                                            md5: f.md5,
                                            templateType: type,
                                            createdBy: userId,
                                            format: f.fileName.substr(f.fileName.lastIndexOf('.') + 1)
                                        };
                                    });
                                    controller.saveData(data);
                                    Ext.Msg.alert(i18n.getKey('info'), i18n.getKey('文件上传成功') + "!");
                                },
                                failure: function (form, resp) {
                                    Ext.Msg.alert(i18n.getKey('requestFailed'), resp?.response?.data?.message);
                                }
                            });
                        }
                    }
                }
            ]
        });
        me.items = [
            {
                name: 'type',
                xtype: 'combo',
                fieldLabel: i18n.getKey('type'),
                labelWidth: 130,
                itemId: 'type',
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'displayName'],
                    data: [
                        {"value": "PAGE", "displayName": 'page'},
                        {"value": "IMPRESSION", "displayName": 'impression'},
                        {"value": "TEXT", "displayName": 'text'},
                        {"value": "DESCRIPTION_PAGE", "displayName": 'descriptionPage'}
//                            {"value": "sheet", "displayName": 'sheet' }
                    ]
                }),
                queryMode: 'local',
                displayField: 'displayName',
                valueField: 'value',
                allowBlank: false,
                editable: false
            },
            fileUploadComp

        ];
        me.callParent(arguments);
    }
});
