/**
 * Created by nan on 2020/7/10.
 */
Ext.define("CGP.compose.signature.view.SignatureForm", {
    extend: "Ext.panel.Panel",
    layout: {
        type: 'vbox',
        align: 'center'
    },
    header: false,
    autoScroll: true,
    initComponent: function () {
        var me = this;
        var localTemplate = Ext.create("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.LocalTemplateLayout", {
            itemId: 'localTemplate',
            name: 'templateLayoutConfig',
            hideMode: 'offsets',
            data: null,
            margin: 5
        });
        var preprocessTemplate = Ext.create("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.PreprocessTemplateLayoutConfig", {
            itemId: 'preprocessTemplate',
            name: 'templateLayoutConfig',
            hidden: true,
            hideMode: 'offsets',
            multiSelect: true,
            data: null,
            margin: 5
        });
        me.items = [
            {
                xtype: 'toolbar',
                border: '0 0 1 0',
                margin: 0,
                width: '100%',
                items: [
                    {
                        xtype: 'displayfield',
                        value: '<font color="green" style="font-weight: bold" >' + i18n.getKey('baseInfo') + '</font>',
                    }
                ],
                isValid: function () {
                    return true;
                },
                getName: Ext.emptyFn,
                getValue: Ext.emptyFn,
                setValue: Ext.emptyFn,
            },
            Ext.create('CGP.compose.signature.view.ComposingContainerTypeConfig', {
                itemId: 'ComposingContainerTypeConfig',
                data: null,
                padding: '0px 20px',
                defaults: {
                    margin: 5
                }
            }),
            {
                xtype: 'toolbar',
                border: '0 0 1 0',
                margin: 0,
                width: '100%',
                items: [
                    {
                        xtype: 'displayfield',
                        value: '<font color="green" style="font-weight: bold" >' + i18n.getKey('模板配置') + '</font>',
                    },
                ],
                isValid: function () {
                    return true;
                },
                getName: Ext.emptyFn,
                getValue: Ext.emptyFn,
                setValue: Ext.emptyFn,
            },
            localTemplate,
            preprocessTemplate

        ];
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
    setValue: function (data) {
        var me = this, showLocal = true;
        var oldData = new Date().getTime();
        var items = me.items.items;
        if (data['layoutConfig'] && data['layoutConfig']['preprocessTemplateNames']) {
            showLocal = false;
        }
        me.showTemplate(showLocal);
        Ext.Array.each(items, function (item) {
            if (!item.hidden) {
                if (item.name == 'templateLayoutConfig') {
                    item.setValue(data[item.name]);
                } else {
                    item.setValue(data);
                }
            }
        });
        var newData = new Date().getTime();
    },
    getValue: function () {
        var me = this, data = {};
        var items = me.items.items;

        Ext.Array.each(items, function (item) {
            if (!item.hidden) {
                if (item.name == 'templateLayoutConfig') {
                    data[item.name] = item.getValue();
                } else {
                    item.getValue(data);
                }
            }
        });
        data.clazz = 'com.qpp.impression.domain.signature.SignatureTypeConfig';
        return data;
    },
    showTemplate: function (showLocal) {
        var me = this;
        var localTemplate = me.getComponent('localTemplate');
        var preprocessTemplate = me.getComponent('preprocessTemplate');
        if (showLocal) {
            preprocessTemplate.hide();
            localTemplate.show();
        } else {
            preprocessTemplate.show();
            localTemplate.hide();
        }
    }
});

