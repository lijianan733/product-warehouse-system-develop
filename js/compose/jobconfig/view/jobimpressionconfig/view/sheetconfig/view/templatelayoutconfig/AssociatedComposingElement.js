/**
 * Created by admin on 2020/7/9.
 */
Ext.define("CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.AssociatedComposingElement", {
    extend: "Ext.ux.form.ErrorStrickForm",
    requires: [
        'CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.view.templatelayoutconfig.ComposingElements',
        'CGP.compose.pageconfig.model.PageConfigModel'
    ],
    defaults: {
        labelAlign: 'right',
        width: 400,
        labelWidth: 120,
        msgTarget: 'side'
    },
    width: "100%",
    padding: '0 20 20',
    autoScroll: true,
    scroll: 'vertical',
    border: false,
    data: null,
    sheetTemplateIds: null,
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
        var me = this;
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (!item.hidden && data[item.name]) {
                if (item.xtype == "composingelements") {
                    //分页gridcombo load 所有model 后赋值
                    var values = {};
                    var pageConfigModel = Ext.ModelManager.getModel("CGP.compose.pageconfig.model.PageConfigModel");
                    var elData = data[item.name], index = 0;
                    Ext.Array.each(elData, function (val) {
                        pageConfigModel.load(val, {
                            success: function (record, operation) {
                                //values[val] = record.data;
                                item.setValue(record.data);
                            },
                            callback: function (record, operation) {
                                //do something whether the load succeeded or failed
                            }
                        });
                    });
                } else {
                    item.setValue(data[item.name]);
                }
            }
        })
    },
    getValue: function () {
        var me = this,
            data = {"clazz": 'com.qpp.impression.domain.container.AssociatedComposingElementSizeConfig'};
        var items = me.items.items;
        Ext.Array.each(items, function (item) {
            if (item.xtype == "composingelements") {
                data[item.name] = item.getSubmitValue()[0];
            } else {
                data[item.name] = item.getValue();
            }
        });
        return data;
    },
    getKeyData: function (sheetTemplateIds) {
        var me = this,
            result = [],
            controller = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.view.sheetconfig.controller.ComposingElementSize');

        sheetTemplateIds.forEach(itemId => {
            const url = adminPath + `api/dynamicsize/sheettemplates?page=1&limit=1000&filter=[{"name":"_id","value":${itemId},"type":"number"}]`,
                data = controller.getQuery(url)[0],
                {impressionPlaceholders, templateFileName} = data;

            if (impressionPlaceholders.length) {
                impressionPlaceholders.forEach(item => {
                    const {key} = item;
                    key && result.push({
                        key: key,
                        value: key + ` (模板: ${templateFileName})`
                    })
                })
            }
            result = Ext.Array.merge(result, impressionPlaceholders);
        })

        return result;
    },
    initComponent: function () {
        var me = this,
            elementStore = Ext.data.StoreManager.get('composingElStore'),
            {sheetTemplateIds} = me;

        me.items = [
            {
                xtype: 'combo',
                fieldLabel: i18n.getKey('key'),
                store: new Ext.data.Store({
                    fields: ['key', 'value'],
                    data: sheetTemplateIds ? me.getKeyData(sheetTemplateIds) : []
                }),
                displayField: 'value',
                valueField: 'key',
                itemId: 'key',
                name: 'key',
                emptyText: '根据sheetTemplates生成选项',
                editable: true,
                matchFieldWidth: false,
            },
            {
                xtype: 'composingelements',
                name: 'composingElement',
                fieldLabel: i18n.getKey('composingElement'),
                itemId: 'composingElement',
                displayField: '_id',
                valueField: '_id',
                allowBlank: false,
                haveReset: true,
                editable: false,
                store: elementStore
            }
        ]
        me.callParent();
        if (me.data) {
            me.setValue(me.data);
        }
    }
})
