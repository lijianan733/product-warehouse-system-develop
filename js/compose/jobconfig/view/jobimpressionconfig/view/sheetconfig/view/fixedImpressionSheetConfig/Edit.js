/**
 *
 */
Ext.Loader.syncRequire(["CGP.common.field.TemplateUpload"]);
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.fixedImpressionSheetConfig.Edit", {
    extend: "Ext.panel.Panel",
    alias: 'widget.fixedsheetconfig',
    layout: {
        type: 'vbox',
        align: 'left'
    },
    header: false,
    width: "100%",
//    autoScroll: true,
//    scroll: 'vertical',
    sheetConfigData: null,
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.controller.Controller');
        if (JSGetQueryString('jobConfigId')) {
            controller.composingElStore(JSGetQueryString('jobConfigId'));
        }
        var preprocessTemplate = Ext.create("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.PreprocessTemplateLayoutConfig", {
            itemId: 'preprocessTemplate',
            name: 'templateLayoutConfig',
            hidden: true,
            hideMode: 'offsets',
            disabled: true,
            data: null
        });
        me.items = [
            Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.fixedImpressionSheetConfig.ComposingContainerTypeConfig',
                {
                    data: me.sheetConfigData
                }),
            {
                xtype: 'templatefield',
                name: 'location',
                fieldLabel: i18n.getKey('template'),
                itemId: 'template',
                allowBlank: false,
                labelAlign: "right",
                width: 400,
                labelWidth: 140,
                url: composingPath + 'api/templates/upload?type=',
                useType: 'IMPRESSION',
                allowFileType: ['.svg', '.pdf'],
                downloadUrl: adminPath.split('cgp-rest')[0] + 'composing-config-management/api/templates/download'
            },
            {
                xtype: 'numberfield',
                width: 400,
                labelWidth: 140,
                name: 'width',
                labelAlign: "right",
                tipInfo: JSTransformHtml('<font color="red">模板为AI类型的时候,程序无法读取宽高,宽高为必填;</font><br>+' +
                    '为空表示由程序读取模板宽高<br>' +
                    '<br>有具体值则表示优先用输入的值作为宽或高;'),
                fieldLabel: i18n.getKey('width'),
                itemId: 'width',
            },
            {
                xtype: 'numberfield',
                tipInfo: JSTransformHtml('<font color="red">模板为AI类型的时候,程序无法读取宽高,宽高为必填;</font><br>+' +
                    '为空表示由程序读取模板宽高<br>' +
                    '<br>有具体值则表示优先用输入的值作为宽或高;'),
                name: 'height',
                width: 400,
                labelAlign: "right",
                labelWidth: 140,
                fieldLabel: i18n.getKey('height'),
                itemId: 'height',
            },
            preprocessTemplate
        ];
        me.callParent(arguments);
    },
    listeners: {
        afterrender: function (comp) {
            if (!Ext.isEmpty(comp.sheetConfigData)) {
                comp.setValue(comp.sheetConfigData);
            }
        }
    },
    updateLayout: function () {
        var me = this;
        me.callParent(arguments);
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        if (me.rendered == true) {
            me.items.items.forEach(function (item) {
                if (!item.hidden && item.isValid() == false) {
                    isValid = false;
                }
            });
        }
        return isValid;
    },
    switchShow: function (preprocess) {
        var me = this;
        var localTemplate = me.getComponent('template');
        var width = me.getComponent('width');
        var height = me.getComponent('height');
        var preprocessTemplate = me.getComponent('preprocessTemplate');
        if (preprocess) {
            preprocessTemplate.enable();
            preprocessTemplate.show();
            localTemplate.hide();
            localTemplate.disable();
            width.hide();
            height.hide();
            width.disable();
            height.disable();
        } else {
            preprocessTemplate.hide();
            preprocessTemplate.disable();
            localTemplate.enable();
            localTemplate.show();
            width.show();
            height.show();
            width.enable();
            height.enable();
        }
    },
    setValue: function (data) {
        var me = this, isPreprocess = true;
        var items = me.items.items;
        if (data['clazz'] == 'com.qpp.impression.domain.sheet.LocalFixedSheetTemplateConfig') {
            isPreprocess = false;
        }
        me.switchShow(isPreprocess);
        me._id = data._id;
        Ext.Array.each(items, function (item) {
            if (!item.hidden && item.xtype != 'button') {
                if (item.name == 'location' || item.name == 'width' || item.name == 'height') {
                    item.setValue(data[item.name]);
                } else {
                    item.setValue(data);
                }
            }
        })
    },
    getValue: function () {
        var me = this, data = {
            _id: me._id || JSGetCommonKey()
        };
        var items = me.items.items;
        items.forEach(function (item) {
            if (!item.hidden && item.xtype != 'button') {
                if (item.name == 'location' || item.name == 'width' || item.name == 'height') {
                    data[item.name] = item.getValue();
                } else if (item.name == 'templateLayoutConfig') {
                    var curValue = item.getValue();
                    if (curValue.clazz) {
                        delete curValue.clazz;
                    }
                    Ext.merge(data, curValue);
                } else {
                    Ext.merge(data, item.getValue());
                }
            }
        });
        data['code'] = data.name;
        return data;
    }
});
