/**
 * 角色编辑页面
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.Edit", {
    extend: "Ext.panel.Panel",
    alias: 'widget.sheetconfig',
    layout: {
        type: 'vbox',
        align: 'center'
    },
    header: false,
    width: "100%",
    sheetConfigData: null,
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.controller.Controller');
        if (JSGetQueryString('jobConfigId')) {
            controller.composingElStore(JSGetQueryString('jobConfigId'));
        }
        var localTemplate = Ext.create("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.LocalTemplateLayout", {
            itemId: 'localTemplate',
            name: 'templateLayoutConfig',
            hideMode: 'offsets',
            data: null
        });
        var preprocessTemplate = Ext.create("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.PreprocessTemplateLayoutConfig", {
            itemId: 'preprocessTemplate',
            name: 'templateLayoutConfig',
            hidden: true,
            hideMode: 'offsets',
            disabled: true,
            data: null
        });
        me.items = [
            Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.ComposingContainerTypeConfig', {
                data: me.sheetConfigData
            }),
            localTemplate,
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
        var localTemplate = me.getComponent('localTemplate');
        var preprocessTemplate = me.getComponent('preprocessTemplate');
        if (preprocess) {
            preprocessTemplate.enable();
            preprocessTemplate.show();
            localTemplate.hide();
            localTemplate.disable();
        } else {
            preprocessTemplate.hide();
            preprocessTemplate.disable();
            localTemplate.enable();
            localTemplate.show();
        }
    },
    setValue: function (data) {
        var me = this, isPreprocess = true;
        var items = me.items.items;
        if (data['templateLayoutConfig'] && data['templateLayoutConfig']['clazz'] == 'com.qpp.impression.domain.container.LocalTemplateLayoutConfig') {
            isPreprocess = false;
        }
        me.switchShow(isPreprocess);
        me._id = data._id;
        Ext.Array.each(items, function (item) {
            if (!item.hidden && item.xtype != 'button') {
                if (item.name == 'templateLayoutConfig') {
                    item.setValue(data[item.name]);
                } else {
                    item.setValue(data);
                }
            }
        })
    },
    getValue: function () {
        var me = this, data = {
            "clazz": 'com.qpp.impression.domain.sheet.ImpressionSheetTemplateConfig',
            _id: me._id || JSGetCommonKey()
        };
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (!item.hidden && item.xtype != 'button') {
                if (item.name == 'templateLayoutConfig') {
                    data[item.name] = item.getValue();
                } else {
                    item.getValue(data);
                }
            }
        });
        if (data.name) {
            data['code'] = data.name;
        }
        return data;
    }
});
